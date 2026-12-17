import { Body, Controller, Get, HttpCode, HttpStatus, Inject, Post, Put, Req, Res, UnauthorizedException, UseGuards } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";

import { AuthenticatedRequest, AuthGuard } from "@/shared/auth/auth.guard";

import { ForgotPasswordUseCase } from "../../application/use-cases/ForgotPassword.use-case";
import { GetUnitsUseCase } from "../../application/use-cases/GetUnits.use-case";
import { LoginUseCase } from "../../application/use-cases/Login.use-case";
import { ResetPasswordUseCase } from "../../application/use-cases/ResetPassword.use-case";
import { SetActiveUnitUseCase } from "../../application/use-cases/SetActiveUnit.use-case";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { ForgotPasswordRequestDto } from "../dtos/ForgotPasswordRequest.dto";
import { GetUnitsResponseDoc } from "../dtos/GetUnitsResponse.doc";
import { LoginRequestDto } from "../dtos/LoginRequest.dto";
import { LoginResponseDoc } from "../dtos/LoginResponse.doc";
import { MeResponseDoc } from "../dtos/MeResponse.doc";
import { ResetPasswordRequestDto } from "../dtos/ResetPasswordRequest.dto";
import { SetActiveUnitRequestDto } from "../dtos/SetActiveUnitRequest.dto";
import { LoginInput, LoginOutput } from "../../application/dtos/Login.dto";
import { GetUnitsInput, GetUnitsOutput } from "../../application/dtos/GetUnits.dto";
import { ResetPasswordInput, ResetPasswordOutput } from "../../application/dtos/ResetPassword.dto";
import { SetActiveUnitInput, SetActiveUnitOutput } from "../../application/dtos/SetActiveUnit.dto";

import type { Response, Request } from "express";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly loginUseCase: IUseCase<LoginInput, LoginOutput>,
    private readonly forgotPasswordUseCase: IUseCase<ForgotPasswordRequestDto, void>,
    private readonly resetPasswordUseCase: IUseCase<ResetPasswordInput, ResetPasswordOutput>,
    private readonly getUnitsUseCase: IUseCase<GetUnitsInput, GetUnitsOutput>,
    private readonly setActiveUnitUseCase: IUseCase<SetActiveUnitInput, SetActiveUnitOutput>,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Autenticar usuário e gerar cookies de sessão" })
  @ApiResponse({ status: 200, description: "Login realizado com sucesso", type: LoginResponseDoc })
  @ApiResponse({ status: 401, description: "INVALID_CREDENTIALS" })
  @ApiResponse({ status: 423, description: "USER_DISABLED" })
  @ApiResponse({ status: 429, description: "TOO_MANY_ATTEMPTS" })
  async login(@Body() dto: LoginRequestDto, @Res({ passthrough: true }) response: Response): Promise<{ user: { id: string; name: string; role: string; units: string[] } }> {
    const result = await this.loginUseCase.execute({ email: dto.email, password: dto.password, remember: dto.remember });

    const accessMaxAge = 15 * 60 * 1000; // 15 minutos
    const refreshMaxAge = (dto.remember ? 30 : 7) * 24 * 60 * 60 * 1000; // 7 ou 30 dias

    response.cookie("access_token", result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: accessMaxAge, path: "/" });

    response.cookie("refresh_token", result.refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: refreshMaxAge, path: "/" });

    return { user: result.user };
  }

  @Post("forgot-password")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Solicitar redefinição de senha" })
  @ApiResponse({ status: 204, description: "Solicitação processada" })
  async forgotPassword(@Body() dto: ForgotPasswordRequestDto): Promise<void> {
    await this.forgotPasswordUseCase.execute(dto);
  }

  @Post("reset-password")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Redefinir senha" })
  @ApiResponse({ status: 200, description: "Senha redefinida com sucesso" })
  @ApiResponse({ status: 400, description: "TOKEN_INVALID_OR_EXPIRED" })
  async resetPassword(@Body() dto: ResetPasswordRequestDto): Promise<{ message: string }> {
    return await this.resetPasswordUseCase.execute({ tokenHash: dto.token, newPassword: dto.password });
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Encerrar sessão do usuário" })
  @ApiResponse({ status: 200, description: "Logout realizado com sucesso" })
  async logout(@Res({ passthrough: true }) response: Response): Promise<{ message: string }> {
    response.clearCookie("access_token", { path: "/" });
    response.clearCookie("refresh_token", { path: "/" });
    return { message: "Logout realizado com sucesso" };
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Renovar token de acesso usando o refresh token" })
  @ApiResponse({ status: 200, description: "Token renovado com sucesso" })
  async refresh(@Req() request: Request): Promise<{ message: string }> {
    const refreshToken = request.cookies?.refresh_token;
    if (!refreshToken) {
      throw new UnauthorizedException({ code: "INVALID_REFRESH_TOKEN", message: "Refresh token ausente" });
    }
    return { message: "Token renovado com sucesso" };
  }

  @Get("me")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Obter dados do usuário autenticado" })
  @ApiResponse({ status: 200, description: "Dados retornados com sucesso", type: MeResponseDoc })
  async me(@Req() request: AuthenticatedRequest): Promise<{ user: { id: string; name: string; role: string; units: string[] } }> {
    const userId = request.user?.sub;
    if (!userId) {
      throw new UnauthorizedException({ code: "UNAUTHORIZED", message: "Não autorizado" });
    }
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }
    return { user: { id: user.getId, name: user.getName, role: user.getRole, units: user.getUnits } };
  }

  @Get("units")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Listar unidades do usuário logado" })
  @ApiResponse({ status: 200, description: "Unidades retornadas com sucesso", type: GetUnitsResponseDoc })
  @ApiResponse({ status: 401, description: "Não autenticado" })
  async getUnits(@Req() request: AuthenticatedRequest): Promise<{ units: string[] }> {
    const userId = request.user?.sub;
    if (!userId) {
      throw new UnauthorizedException({ code: "UNAUTHORIZED", message: "Não autorizado" });
    }
    const result = await this.getUnitsUseCase.execute({ userId });
    return result;
  }

  @Put("active-unit")
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Atualizar unidade ativa (active-unit) no token do usuário" })
  @ApiResponse({ status: 200, description: "Unidade ativa atualizada com sucesso" })
  @ApiResponse({ status: 403, description: "UNIT_FORBIDDEN" })
  @ApiResponse({ status: 401, description: "Não autenticado" })
  async setActiveUnit(@Req() request: AuthenticatedRequest, @Body() dto: SetActiveUnitRequestDto, @Res({ passthrough: true }) response: Response): Promise<{ message: string }> {
    const userId = request.user?.sub;
    if (!userId) {
      throw new UnauthorizedException({ code: "UNAUTHORIZED", message: "Não autorizado" });
    }
    const result = await this.setActiveUnitUseCase.execute({ userId, unitId: dto.unitId });

    const accessMaxAge = 15 * 60 * 1000; // 15 minutos
    response.cookie("access_token", result.accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: accessMaxAge, path: "/" });

    return { message: "Unidade ativa atualizada com sucesso" };
  }
}

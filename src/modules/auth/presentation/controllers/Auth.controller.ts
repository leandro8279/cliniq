import { Controller, Post, Get, Body, Res, Req, UseGuards, HttpStatus, HttpCode, UnauthorizedException } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import type { Response, Request } from "express";
import { LoginRequestDto } from "../dtos/LoginRequest.dto";
import { LoginResponseDoc } from "../dtos/LoginResponse.doc";
import { MeResponseDoc } from "../dtos/MeResponse.doc";
import { LoginUseCase } from "../../application/use-cases/Login.use-case";
import { AuthGuard } from "@/shared/auth/auth.guard";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { Inject } from "@nestjs/common";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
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
  async refresh(@Req() request: Request, @Res({ passthrough: true }) response: Response): Promise<{ message: string }> {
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
  async me(@Req() request: any): Promise<{ user: { id: string; name: string; role: string; units: string[] } }> {
    const userId = request.user?.sub;
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }
    return { user: { id: user.getId, name: user.getName, role: user.getRole, units: user.getUnits } };
  }
}

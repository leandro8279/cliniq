import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { ITokenProvider } from "@/shared/providers/Token/TokenProvider.interface";
import { HttpException, HttpStatus, UnauthorizedException } from "@nestjs/common";

import { LoginInput, LoginOutput, toLoginResponse } from "@/modules/auth/application/dtos/Login.dto";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

import type { Role } from "@/shared/providers/Token/TokenProvider.interface";
import type { IHashProvider } from "@/shared/providers/Hash/HashProvider.interface";

export const LOGIN_USE_CASE = Symbol("LOGIN_USE_CASE");

export class LoginUseCase implements IUseCase<LoginInput, LoginOutput> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly tokenProvider: ITokenProvider,
    private readonly hashProvider: IHashProvider,
  ) {}

  public async execute(input: LoginInput): Promise<LoginOutput> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedException({ code: "INVALID_CREDENTIALS", message: "Credenciais inválidas" });
    }

    const passwordMatch = await this.hashProvider.compareHash(input.password, user.getPassword);
    if (!passwordMatch) {
      throw new UnauthorizedException({ code: "INVALID_CREDENTIALS", message: "Credenciais inválidas" });
    }

    if (user.getIsDisabled) {
      throw new HttpException({ code: "USER_DISABLED", message: "Usuário desativado" }, HttpStatus.UNPROCESSABLE_ENTITY);
    }

    const accessToken = this.tokenProvider.generateAccessToken({ sub: user.getId, clinicId: user.getClinicId, unitId: user.getUnitId, role: user.getRole as Role });

    const refreshToken = this.tokenProvider.generateRefreshToken({ sub: user.getId });

    return toLoginResponse(accessToken, refreshToken, user);
  }
}

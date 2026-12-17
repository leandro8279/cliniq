import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { ResetPasswordInput, ResetPasswordOutput, toResetPasswordResponse } from "../dtos/ResetPassword.dto";
import { USER_REPOSITORY, IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { PASSWORD_RESET_REPOSITORY, IPasswordResetRepository } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { HASH_PROVIDER, IHashProvider } from "@/shared/providers/Hash/HashProvider.interface";

@Injectable()
export class ResetPasswordUseCase implements IUseCase<ResetPasswordInput, ResetPasswordOutput> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(PASSWORD_RESET_REPOSITORY)
    private readonly passwordResetRepository: IPasswordResetRepository,
    @Inject(HASH_PROVIDER)
    private readonly hashProvider: IHashProvider,
  ) {}

  public async execute(input: ResetPasswordInput): Promise<ResetPasswordOutput> {
    if (input.newPassword.length < 8 || !/[A-Za-z]/.test(input.newPassword) || !/[0-9]/.test(input.newPassword)) {
      throw new BadRequestException({ code: "INVALID_PASSWORD", message: "Senha deve ter no mínimo 8 caracteres, letras e números" });
    }

    const resetToken = await this.passwordResetRepository.findByTokenHash(input.tokenHash);

    if (!resetToken || resetToken.getExpiresAt < new Date()) {
      throw new BadRequestException({ code: "TOKEN_INVALID_OR_EXPIRED", message: "Token inválido ou expirado" });
    }

    const user = await this.userRepository.findById(resetToken.getUserId);
    if (!user) {
      throw new BadRequestException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }

    const hashedPassword = await this.hashProvider.generateHash(input.newPassword);
    user.changePassword(hashedPassword);
    user.incrementRefreshTokenVersion();

    await this.userRepository.save(user);
    await this.passwordResetRepository.deleteByUserId(user.getId);

    return toResetPasswordResponse();
  }
}

import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";
import { IPasswordResetRepository } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { ForgotPasswordRequestDto } from "@/modules/auth/presentation/dtos/ForgotPasswordRequest.dto";
import { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { IEmailProvider } from "@/shared/providers/Email/EmailProvider.interface";

import { randomBytes } from "node:crypto";

export const FORGOT_PASSWORD_USE_CASE = Symbol("FORGOT_PASSWORD_USE_CASE");

export class ForgotPasswordUseCase implements IUseCase<ForgotPasswordRequestDto, void> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly passwordResetRepository: IPasswordResetRepository,
    private readonly emailProvider: IEmailProvider,
  ) {}

  public async execute(input: ForgotPasswordRequestDto): Promise<void> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      return; // Do not reveal existence
    }

    // Invalidate existing tokens
    await this.passwordResetRepository.deleteByUserId(user.getId);

    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await this.passwordResetRepository.save(
      PasswordResetToken.create({
        tokenHash: token, // Should hash this in production
        userId: user.getId,
        expiresAt,
      }),
    );

    await this.emailProvider.send(user.getEmail, "Redefinição de senha", `Seu token de redefinição é: ${token}`);
  }
}

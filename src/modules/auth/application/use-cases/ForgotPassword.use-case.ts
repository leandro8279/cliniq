import { Inject, Injectable } from "@nestjs/common";

import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";
import { IPasswordResetRepository, PASSWORD_RESET_REPOSITORY } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { ForgotPasswordRequestDto } from "@/modules/auth/presentation/dtos/ForgotPasswordRequest.dto";
import { IUserRepository, USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { EMAIL_PROVIDER, IEmailProvider } from "@/shared/providers/Email/EmailProvider.interface";

import { randomBytes } from "node:crypto";

@Injectable()
export class ForgotPasswordUseCase implements IUseCase<ForgotPasswordRequestDto, void> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(PASSWORD_RESET_REPOSITORY)
    private readonly passwordResetRepository: IPasswordResetRepository,
    @Inject(EMAIL_PROVIDER)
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

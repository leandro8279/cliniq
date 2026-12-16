import { Inject, Injectable } from "@nestjs/common";
import { USER_REPOSITORY, IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { PASSWORD_RESET_REPOSITORY, IPasswordResetRepository } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { EMAIL_PROVIDER, IEmailProvider } from "@/shared/providers/Email/EmailProvider.interface";
import { PasswordResetToken } from "../../domain/entities/PasswordResetToken.entity";
import { randomBytes } from "node:crypto";

@Injectable()
export class ForgotPasswordUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(PASSWORD_RESET_REPOSITORY)
    private readonly passwordResetRepository: IPasswordResetRepository,
    @Inject(EMAIL_PROVIDER)
    private readonly emailProvider: IEmailProvider,
  ) {}

  public async execute(email: string): Promise<void> {
    const user = await this.userRepository.findByEmail(email);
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

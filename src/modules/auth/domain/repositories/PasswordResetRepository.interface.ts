import { PasswordResetToken } from "../entities/PasswordResetToken.entity";

export interface IPasswordResetRepository {
  save(token: PasswordResetToken): Promise<void>;
  findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null>;
  deleteByUserId(userId: string): Promise<void>;
}

export const PASSWORD_RESET_REPOSITORY = Symbol("PASSWORD_RESET_REPOSITORY");

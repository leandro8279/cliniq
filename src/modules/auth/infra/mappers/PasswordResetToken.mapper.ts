import { PasswordResetToken } from "../../domain/entities/PasswordResetToken.entity";
import { PasswordResetTokenEntity } from "../entities/PasswordResetToken.entity";

export class PasswordResetTokenMapper {
  static toDomain(entity: PasswordResetTokenEntity): PasswordResetToken {
    return PasswordResetToken.restore({ id: entity.id, tokenHash: entity.tokenHash, userId: entity.userId, expiresAt: entity.expiresAt, createdAt: entity.createdAt });
  }

  static toPersistence(domain: PasswordResetToken): PasswordResetTokenEntity {
    const entity = new PasswordResetTokenEntity();
    entity.id = domain.getId;
    entity.tokenHash = domain.getTokenHash;
    entity.userId = domain.getUserId;
    entity.expiresAt = domain.getExpiresAt;
    entity.createdAt = domain.getCreatedAt;
    return entity;
  }
}

import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";
import { PasswordResetTokenEntity } from "../entities/PasswordResetToken.entity";
import { PasswordResetTokenMapper } from "./PasswordResetToken.mapper";
import { describe, expect, it } from "vitest";

describe("PasswordResetTokenMapper", () => {
  it("deve mapear PasswordResetTokenEntity para PasswordResetToken (toDomain)", () => {
    const entity = new PasswordResetTokenEntity();
    entity.id = "1";
    entity.tokenHash = "hash";
    entity.userId = "u1";
    entity.expiresAt = new Date();
    entity.createdAt = new Date();

    const domain = PasswordResetTokenMapper.toDomain(entity);

    expect(domain).toBeInstanceOf(PasswordResetToken);
    expect(domain.getId).toBe(entity.id);
    expect(domain.getTokenHash).toBe(entity.tokenHash);
    expect(domain.getUserId).toBe(entity.userId);
    expect(domain.getExpiresAt).toEqual(entity.expiresAt);
    expect(domain.getCreatedAt).toEqual(entity.createdAt);
  });

  it("deve mapear PasswordResetToken para PasswordResetTokenEntity (toPersistence)", () => {
    const domain = PasswordResetToken.restore({
      id: "1",
      tokenHash: "hash",
      userId: "u1",
      expiresAt: new Date(),
      createdAt: new Date(),
    });

    const entity = PasswordResetTokenMapper.toPersistence(domain);

    expect(entity).toBeInstanceOf(PasswordResetTokenEntity);
    expect(entity.id).toBe(domain.getId);
    expect(entity.tokenHash).toBe(domain.getTokenHash);
    expect(entity.userId).toBe(domain.getUserId);
    expect(entity.expiresAt).toEqual(domain.getExpiresAt);
    expect(entity.createdAt).toEqual(domain.getCreatedAt);
  });
});

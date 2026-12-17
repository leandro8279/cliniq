import { beforeEach, describe, expect, it, vi } from "vitest";
import { Repository } from "typeorm";
import { TypeOrmPasswordResetRepository } from "./TypeOrmPasswordReset.repository";
import { PasswordResetTokenEntity } from "../entities/PasswordResetToken.entity";
import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";

describe("TypeOrmPasswordResetRepository", () => {
  let repository: TypeOrmPasswordResetRepository;
  let mockRepository: any;

  beforeEach(() => {
    mockRepository = { save: vi.fn(), findOne: vi.fn(), delete: vi.fn() } as any;

    const mockDataSource = { getRepository: vi.fn().mockReturnValue(mockRepository) } as any;

    repository = new TypeOrmPasswordResetRepository(mockDataSource);
  });

  it("deve salvar um token", async () => {
    const token = PasswordResetToken.create({ userId: "u1", tokenHash: "hash", expiresAt: new Date() });

    await repository.save(token);

    expect(mockRepository.save).toHaveBeenCalled();
  });

  it("deve encontrar um token pelo hash", async () => {
    const entity = new PasswordResetTokenEntity();
    entity.userId = "u1";
    entity.tokenHash = "hash";
    entity.expiresAt = new Date();
    mockRepository.findOne.mockResolvedValue(entity);

    const result = await repository.findByTokenHash("hash");

    expect(mockRepository.findOne).toHaveBeenCalledWith({ where: { tokenHash: "hash" } });
    expect(result).toBeInstanceOf(PasswordResetToken);
  });

  it("deve deletar tokens pelo userId", async () => {
    await repository.deleteByUserId("u1");
    expect(mockRepository.delete).toHaveBeenCalledWith({ userId: "u1" });
  });
});

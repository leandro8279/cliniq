import { beforeEach, describe, expect, it } from "vitest";
import { BadRequestException } from "@nestjs/common";
import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";
import { IPasswordResetRepository } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { User } from "@/modules/users/domain/entities/User.entity";
import { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { IHashProvider } from "@/shared/providers/Hash/HashProvider.interface";
import { ResetPasswordUseCase } from "./ResetPassword.use-case";

class InMemoryUserRepository implements IUserRepository {
  readonly users: User[] = [];

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.getEmail === email) ?? null;
  }
  async findById(id: string): Promise<User | null> {
    return this.users.find((user) => user.getId === id) ?? null;
  }
  async save(user: User): Promise<void> {
    const index = this.users.findIndex((u) => u.getId === user.getId);
    if (index >= 0) this.users[index] = user;
    else this.users.push(user);
  }
}

class InMemoryPasswordResetRepository implements IPasswordResetRepository {
  readonly tokens: PasswordResetToken[] = [];

  async save(token: PasswordResetToken): Promise<void> {
    this.tokens.push(token);
  }
  async findByTokenHash(tokenHash: string): Promise<PasswordResetToken | null> {
    return this.tokens.find((token) => token.getTokenHash === tokenHash) ?? null;
  }
  async deleteByUserId(userId: string): Promise<void> {
    const index = this.tokens.findIndex((token) => token.getUserId === userId);
    if (index >= 0) {
      this.tokens.splice(index, 1);
    }
  }
}

class InMemoryHashProvider implements IHashProvider {
  async generateHash(payload: string): Promise<string> {
    return `hashed_${payload}`;
  }
  async compareHash(payload: string, hashed: string): Promise<boolean> {
    return hashed === `hashed_${payload}`;
  }
}

describe("ResetPasswordUseCase", () => {
  let userRepository: InMemoryUserRepository;
  let passwordResetRepository: InMemoryPasswordResetRepository;
  let hashProvider: InMemoryHashProvider;
  let useCase: ResetPasswordUseCase;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    passwordResetRepository = new InMemoryPasswordResetRepository();
    hashProvider = new InMemoryHashProvider();
    useCase = new ResetPasswordUseCase(userRepository, passwordResetRepository, hashProvider);
  });

  it("deve validar a complexidade da senha", async () => {
    await expect(useCase.execute({ tokenHash: "token", newPassword: "123" })).rejects.toBeInstanceOf(BadRequestException);
  });

  it("deve falhar se o token for inválido ou expirado", async () => {
    await expect(useCase.execute({ tokenHash: "invalid-token", newPassword: "Senha1234" })).rejects.toBeInstanceOf(BadRequestException);
  });

  it("deve redefinir a senha com sucesso", async () => {
    const user = User.create({ name: "João", email: "joao@exemplo.com", password: "oldPassword", role: "admin", clinicId: "clinic-1", unitId: "unit-1" });
    await userRepository.save(user);

    const token = PasswordResetToken.create({ tokenHash: "valid-token", userId: user.getId, expiresAt: new Date(Date.now() + 60 * 60 * 1000) });
    await passwordResetRepository.save(token);

    await useCase.execute({ tokenHash: "valid-token", newPassword: "Senha1234" });

    const updatedUser = await userRepository.findById(user.getId);
    expect(updatedUser?.getPassword).toBe("hashed_Senha1234");
    expect(passwordResetRepository.tokens).toHaveLength(0);
  });
});

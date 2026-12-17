import { beforeEach, describe, expect, it } from "vitest";
import { PasswordResetToken } from "@/modules/auth/domain/entities/PasswordResetToken.entity";
import { IPasswordResetRepository } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { User } from "@/modules/users/domain/entities/User.entity";
import { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { IEmailProvider } from "@/shared/providers/Email/EmailProvider.interface";
import { ForgotPasswordUseCase } from "./ForgotPassword.use-case";

class InMemoryUserRepository implements IUserRepository {
  readonly users: User[] = [];

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.getEmail === email) ?? null;
  }
  async findById(id: string): Promise<User | null> {
    return this.users.find((user) => user.getId === id) ?? null;
  }
  async save(user: User): Promise<void> {
    this.users.push(user);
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

class InMemoryEmailProvider implements IEmailProvider {
  readonly sentEmails: { to: string; subject: string; body: string }[] = [];

  async send(to: string, subject: string, body: string): Promise<void> {
    this.sentEmails.push({ to, subject, body });
  }
}

describe("ForgotPasswordUseCase", () => {
  let userRepository: InMemoryUserRepository;
  let passwordResetRepository: InMemoryPasswordResetRepository;
  let emailProvider: InMemoryEmailProvider;
  let useCase: ForgotPasswordUseCase;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    passwordResetRepository = new InMemoryPasswordResetRepository();
    emailProvider = new InMemoryEmailProvider();
    useCase = new ForgotPasswordUseCase(userRepository, passwordResetRepository, emailProvider);
  });

  it("não deve enviar e-mail se o usuário não existir", async () => {
    await useCase.execute({ email: "nao-existe@exemplo.com" });
    expect(emailProvider.sentEmails).toHaveLength(0);
  });

  it("deve criar um token e enviar e-mail se o usuário existir", async () => {
    const user = User.create({ name: "João", email: "joao@exemplo.com", password: "password123", role: "admin", clinicId: "clinic-1", unitId: "unit-1" });
    await userRepository.save(user);

    await useCase.execute({ email: "joao@exemplo.com" });

    expect(emailProvider.sentEmails).toHaveLength(1);
    expect(emailProvider.sentEmails[0].to).toBe("joao@exemplo.com");
    expect(passwordResetRepository.tokens).toHaveLength(1);
    expect(passwordResetRepository.tokens[0].getUserId).toBe(user.getId);
  });

  it("deve invalidar token existente antes de criar um novo", async () => {
    const user = User.create({ name: "João", email: "joao@exemplo.com", password: "password123", role: "admin", clinicId: "clinic-1", unitId: "unit-1" });
    await userRepository.save(user);

    await useCase.execute({ email: "joao@exemplo.com" });
    await useCase.execute({ email: "joao@exemplo.com" });

    expect(passwordResetRepository.tokens).toHaveLength(1);
    expect(passwordResetRepository.tokens[0].getUserId).toBe(user.getId);
  });
});

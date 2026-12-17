import { beforeEach, describe, expect, it } from "vitest";
import { UnauthorizedException, HttpException, HttpStatus } from "@nestjs/common";
import { LoginUseCase } from "@/modules/auth/application/use-cases/Login.use-case";
import { User } from "@/modules/users/domain/entities/User.entity";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { ITokenProvider, TokenPayload, Role } from "@/shared/providers/Token/TokenProvider.interface";
import type { IHashProvider } from "@/shared/providers/Hash/HashProvider.interface";

class InMemoryUserRepository implements IUserRepository {
  readonly items: User[] = [];

  async findByEmail(email: string): Promise<User | null> {
    return this.items.find((item) => item.getEmail.toLowerCase() === email.toLowerCase()) ?? null;
  }

  async findById(id: string): Promise<User | null> {
    return this.items.find((item) => item.getId === id) ?? null;
  }

  async save(user: User): Promise<void> {
    const index = this.items.findIndex((item) => item.getId === user.getId);
    if (index >= 0) this.items[index] = user;
    else this.items.push(user);
  }
}

class InMemoryTokenProvider implements ITokenProvider {
  generateAccessToken(payload: TokenPayload): string {
    return `access-token-${payload.sub}`;
  }

  generateRefreshToken(payload: { sub: string }): string {
    return `refresh-token-${payload.sub}`;
  }

  verifyAccessToken(token: string): TokenPayload | null {
    return null;
  }

  verifyRefreshToken(token: string): { sub: string } | null {
    return null;
  }
}

class InMemoryHashProvider implements IHashProvider {
  async generateHash(payload: string): Promise<string> {
    return `hashed-${payload}`;
  }

  async compareHash(payload: string, hashed: string): Promise<boolean> {
    return hashed === `hashed-${payload}`;
  }
}

describe("LoginUseCase", () => {
  let userRepository: InMemoryUserRepository;
  let tokenProvider: InMemoryTokenProvider;
  let hashProvider: InMemoryHashProvider;
  let useCase: LoginUseCase;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    tokenProvider = new InMemoryTokenProvider();
    hashProvider = new InMemoryHashProvider();
    useCase = new LoginUseCase(userRepository, tokenProvider, hashProvider);
  });

  it("deve realizar login com sucesso com credenciais válidas", async () => {
    const hashedPassword = await hashProvider.generateHash("senha123");
    const user = User.create({ name: "João Silva", email: "joao@example.com", password: hashedPassword, role: "admin", clinicId: "clinic-1", unitId: "unit-1" });
    await userRepository.save(user);

    const result = await useCase.execute({ email: "joao@example.com", password: "senha123" });

    expect(result).toHaveProperty("accessToken");
    expect(result).toHaveProperty("refreshToken");
    expect(result.user).toMatchObject({ id: user.getId, name: "João Silva", role: "admin", units: ["unit-1"] });
  });

  it("deve lançar UnauthorizedException se o e-mail não for encontrado", async () => {
    await expect(useCase.execute({ email: "naoexiste@example.com", password: "senha123" })).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("deve lançar UnauthorizedException se a senha estiver incorreta", async () => {
    const hashedPassword = await hashProvider.generateHash("senha123");
    const user = User.create({ name: "João Silva", email: "joao@example.com", password: hashedPassword, role: "admin", clinicId: "clinic-1", unitId: "unit-1" });
    await userRepository.save(user);

    await expect(useCase.execute({ email: "joao@example.com", password: "senhaerrada" })).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("deve lançar HttpException com código USER_DISABLED se o usuário estiver desativado", async () => {
    const hashedPassword = await hashProvider.generateHash("senha123");
    const user = User.create({ name: "João Silva", email: "joao@example.com", password: hashedPassword, role: "admin", clinicId: "clinic-1", unitId: "unit-1", isDisabled: true });
    await userRepository.save(user);

    let error: HttpException | undefined;
    try {
      await useCase.execute({ email: "joao@example.com", password: "senha123" });
    } catch (e) {
      if (e instanceof HttpException) {
        error = e;
      }
    }

    expect(error).toBeDefined();
    expect(error?.getStatus()).toBe(HttpStatus.UNPROCESSABLE_ENTITY);
    expect(error?.getResponse()).toMatchObject({ code: "USER_DISABLED", message: "Usuário desativado" });
  });
});

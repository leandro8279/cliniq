import { beforeEach, describe, expect, it } from "vitest";
import { UnauthorizedException, HttpException, HttpStatus } from "@nestjs/common";
import { SetActiveUnitUseCase } from "@/modules/auth/application/use-cases/SetActiveUnit.use-case";
import { User } from "@/modules/users/domain/entities/User.entity";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { ITokenProvider, TokenPayload } from "@/shared/providers/Token/TokenProvider.interface";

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
    return `access-token-${payload.sub}-${payload.unitId}`;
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

describe("SetActiveUnitUseCase", () => {
  let userRepository: InMemoryUserRepository;
  let tokenProvider: InMemoryTokenProvider;
  let useCase: SetActiveUnitUseCase;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    tokenProvider = new InMemoryTokenProvider();
    useCase = new SetActiveUnitUseCase(userRepository, tokenProvider);
  });

  it("deve atualizar a unidade ativa com sucesso", async () => {
    const user = User.create({ name: "João Silva", email: "joao@example.com", password: "hash", role: "admin", clinicId: "clinic-1", unitId: "unit-1", units: ["unit-1", "unit-2"] });
    await userRepository.save(user);

    const result = await useCase.execute({ userId: user.getId, unitId: "unit-2" });

    expect(result.accessToken).toBe(`access-token-${user.getId}-unit-2`);
  });

  it("deve lançar UnauthorizedException se o usuário não for encontrado", async () => {
    await expect(useCase.execute({ userId: "non-existent-id", unitId: "unit-1" })).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("deve lançar HttpException se o usuário não pertencer à unidade", async () => {
    const user = User.create({ name: "João Silva", email: "joao@example.com", password: "hash", role: "admin", clinicId: "clinic-1", unitId: "unit-1", units: ["unit-1"] });
    await userRepository.save(user);

    let error: HttpException | undefined;
    try {
      await useCase.execute({ userId: user.getId, unitId: "unit-2" });
    } catch (e) {
      if (e instanceof HttpException) {
        error = e;
      }
    }

    expect(error).toBeDefined();
    expect(error?.getStatus()).toBe(HttpStatus.FORBIDDEN);
    expect(error?.getResponse()).toMatchObject({ code: "UNIT_FORBIDDEN", message: "Usuário não pertence a esta unidade" });
  });
});

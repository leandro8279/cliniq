import { beforeEach, describe, expect, it } from "vitest";
import { UnauthorizedException } from "@nestjs/common";
import { GetUnitsUseCase } from "@/modules/auth/application/use-cases/GetUnits.use-case";
import { User } from "@/modules/users/domain/entities/User.entity";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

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

describe("GetUnitsUseCase", () => {
  let userRepository: InMemoryUserRepository;
  let useCase: GetUnitsUseCase;

  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    useCase = new GetUnitsUseCase(userRepository);
  });

  it("deve retornar as unidades do usuário com sucesso", async () => {
    const user = User.create({ name: "João Silva", email: "joao@example.com", password: "hash", role: "admin", clinicId: "clinic-1", unitId: "unit-1", units: ["unit-1", "unit-2"] });
    await userRepository.save(user);

    const result = await useCase.execute({ userId: user.getId });

    expect(result.units).toEqual(["unit-1", "unit-2"]);
  });

  it("deve lançar UnauthorizedException se o usuário não for encontrado", async () => {
    await expect(useCase.execute({ userId: "non-existent-id" })).rejects.toBeInstanceOf(UnauthorizedException);
  });
});

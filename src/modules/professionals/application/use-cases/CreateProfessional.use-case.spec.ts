import { beforeEach, describe, expect, it } from "vitest";
import { CreateProfessionalUseCase } from "./CreateProfessional.use-case";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import type { IProfessionalRepository } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

class InMemoryProfessionalRepository implements IProfessionalRepository {
  items: Professional[] = [];

  async findById(id: string): Promise<Professional | null> {
    return this.items.find((item) => item.getId === id) ?? null;
  }

  async findByEmail(email: string): Promise<Professional | null> {
    return this.items.find((item) => item.getEmail === email) ?? null;
  }

  async findByCouncil(props: { council: string; uf: string; number: string; clinicId: string }): Promise<Professional | null> {
    return this.items.find((item) => item.getCouncil === props.council && item.getUf === props.uf && item.getNumber === props.number && item.getClinicId === props.clinicId) ?? null;
  }

  async save(professional: Professional): Promise<void> {
    const index = this.items.findIndex((item) => item.getId === professional.getId);
    if (index >= 0) this.items[index] = professional;
    else this.items.push(professional);
  }

  async list(props: { clinicId: string; search?: string; specialty?: string; active?: boolean }): Promise<Professional[]> {
    return [];
  }

  async countFutureAppointments(professionalId: string): Promise<number> {
    return 0;
  }
}

describe("CreateProfessionalUseCase", () => {
  let repository: InMemoryProfessionalRepository;
  let useCase: CreateProfessionalUseCase;

  beforeEach(() => {
    repository = new InMemoryProfessionalRepository();
    useCase = new CreateProfessionalUseCase(repository);
  });

  it("deve criar um novo profissional com sucesso", async () => {
    const props = { name: "Dr. Carlos", email: "carlos@example.com", specialties: ["Geral"], services: ["Consulta"], professionalServices: [], clinicId: "clinic-1", unitId: "unit-1" };

    const output = await useCase.execute(props);

    expect(output.id).toBeDefined();
    expect(output.name).toBe(props.name);

    const savedProfessional = await repository.findById(output.id);
    expect(savedProfessional).toBeDefined();
    expect(savedProfessional?.getId).toBe(output.id);
  });
});

import { beforeEach, describe, expect, it } from "vitest";
import { ListProfessionalsUseCase } from "./ListProfessionals.use-case";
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

  async save(professional: Professional): Promise<void> {
    const index = this.items.findIndex((item) => item.getId === professional.getId);
    if (index >= 0) this.items[index] = professional;
    else this.items.push(professional);
  }

  async list(props: { clinicId: string; search?: string; specialty?: string; active?: boolean }): Promise<Professional[]> {
    return this.items.filter((item) => {
      let matches = item.getClinicId === props.clinicId;
      if (props.search) matches = matches && item.getName.includes(props.search);
      if (props.specialty) matches = matches && item.getSpecialties.includes(props.specialty);
      if (props.active !== undefined) matches = matches && item.getIsDisabled === !props.active;
      return matches;
    });
  }

  async findByCouncil(props: { council: string; uf: string; number: string; clinicId: string }): Promise<Professional | null> {
    return this.items.find((item) => item.getCouncil === props.council && item.getUf === props.uf && item.getNumber === props.number && item.getClinicId === props.clinicId) ?? null;
  }

  async countFutureAppointments(professionalId: string): Promise<number> {
    return 0;
  }
}

describe("ListProfessionalsUseCase", () => {
  let repository: InMemoryProfessionalRepository;
  let useCase: ListProfessionalsUseCase;

  beforeEach(() => {
    repository = new InMemoryProfessionalRepository();
    useCase = new ListProfessionalsUseCase(repository);
  });

  it("deve listar profissionais da clínica", async () => {
    const prof1 = Professional.create({
      name: "Dr. João",
      email: "joao@example.com",
      specialties: ["Cardio"],
      services: ["Consulta"],
      professionalServices: [],
      clinicId: "clinic-1",
      unitId: "unit-1",
    });
    const prof2 = Professional.create({
      name: "Dr. Maria",
      email: "maria@example.com",
      specialties: ["Pediatria"],
      services: ["Consulta"],
      professionalServices: [],
      clinicId: "clinic-1",
      unitId: "unit-1",
    });
    await repository.save(prof1);
    await repository.save(prof2);

    const result = await useCase.execute({ clinicId: "clinic-1" });

    expect(result).toHaveLength(2);
  });
});

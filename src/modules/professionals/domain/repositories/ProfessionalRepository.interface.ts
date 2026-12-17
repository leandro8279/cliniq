import type { Professional } from "@/modules/professionals/domain/entities/Professional.entity";

export interface IProfessionalRepository {
  findById(id: string): Promise<Professional | null>;
  findByEmail(email: string): Promise<Professional | null>;
  findByCouncil(props: { council: string; uf: string; number: string; clinicId: string }): Promise<Professional | null>;
  save(professional: Professional): Promise<void>;
  list(props: { clinicId: string; search?: string; specialty?: string; active?: boolean }): Promise<Professional[]>;
  countFutureAppointments(professionalId: string): Promise<number>;
}

export const PROFESSIONAL_REPOSITORY = Symbol("PROFESSIONAL_REPOSITORY");

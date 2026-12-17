import type { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { Tenant } from "@/shared/types/Tenant.types";

export interface IProfessionalRepository {
  findById(tenant: Tenant, id: string): Promise<Professional | null>;
  findByEmail(tenant: Tenant, email: string): Promise<Professional | null>;
  findByCouncil(tenant: Tenant, props: { council: string; uf: string; number: string }): Promise<Professional | null>;
  save(professional: Professional): Promise<void>;
  list(tenant: Tenant, props: { search?: string; specialty?: string; active?: boolean }): Promise<Professional[]>;
  countFutureAppointments(tenant: Tenant, professionalId: string): Promise<number>;
}

export const PROFESSIONAL_REPOSITORY = Symbol("PROFESSIONAL_REPOSITORY");

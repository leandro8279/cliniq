import type { ProfessionalAvailability } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";

export interface IProfessionalAvailabilityRepository {
  findByProfessionalId(professionalId: string, unitId: string): Promise<ProfessionalAvailability | null>;
  save(availability: ProfessionalAvailability): Promise<void>;
  // Will need method to check appointments, but I'll add that when needed.
}

export const PROFESSIONAL_AVAILABILITY_REPOSITORY = Symbol("PROFESSIONAL_AVAILABILITY_REPOSITORY");

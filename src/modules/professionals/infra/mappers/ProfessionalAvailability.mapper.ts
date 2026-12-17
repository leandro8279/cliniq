import { ProfessionalAvailability, AvailabilityDay } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";
import { ProfessionalAvailabilityEntity } from "@/modules/professionals/infra/entities/ProfessionalAvailability.entity";

export class ProfessionalAvailabilityMapper {
  static toDomain(entity: ProfessionalAvailabilityEntity): ProfessionalAvailability {
    return ProfessionalAvailability.restore({
      id: entity.id,
      professionalId: entity.professionalId,
      slotMinutes: entity.slotMinutes,
      days: entity.days as AvailabilityDay[],
      clinicId: entity.clinicId,
      unitId: entity.unitId,
    });
  }

  static toPersistence(domain: ProfessionalAvailability): Omit<ProfessionalAvailabilityEntity, "createdAt" | "updatedAt"> {
    return { id: domain.getId, professionalId: domain.getProfessionalId, slotMinutes: domain.getSlotMinutes, days: domain.getDays, clinicId: domain.getClinicId, unitId: domain.getUnitId };
  }
}

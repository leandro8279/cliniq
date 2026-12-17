import { ProfessionalAvailability } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";
import { ProfessionalAvailabilityEntity } from "@/modules/professionals/infra/entities/ProfessionalAvailability.entity";

export class ProfessionalAvailabilityMapper {
  static toDomain(entity: ProfessionalAvailabilityEntity): ProfessionalAvailability {
    return ProfessionalAvailability.restore({
      id: entity.id,
      professionalId: entity.professionalId,
      slotMinutes: entity.slotMinutes,
      days: entity.days,
      clinicId: entity.clinicId,
      unitId: entity.unitId,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toPersistence(domain: ProfessionalAvailability): ProfessionalAvailabilityEntity {
    const entity = new ProfessionalAvailabilityEntity();
    entity.id = domain.id;
    entity.professionalId = domain.professionalId;
    entity.slotMinutes = domain.slotMinutes;
    entity.days = domain.days;
    entity.clinicId = domain.clinicId;
    entity.unitId = domain.unitId;
    entity.createdAt = domain.createdAt;
    entity.updatedAt = domain.updatedAt;
    return entity;
  }
}

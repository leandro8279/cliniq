import { Professional } from "../../domain/entities/Professional.entity";
import { ProfessionalEntity } from "../entities/Professional.entity";

export class ProfessionalMapper {
  static toDomain(raw: ProfessionalEntity): Professional {
    return Professional.restore({
      id: raw.id,
      name: raw.name,
      email: raw.email,
      specialties: raw.specialties,
      services: raw.services,
      clinicId: raw.clinicId,
      unitId: raw.unitId,
      isDisabled: raw.isDisabled,
    });
  }

  static toPersistence(professional: Professional): ProfessionalEntity {
    const entity = new ProfessionalEntity();
    entity.id = professional.getId;
    entity.name = professional.getName;
    entity.email = professional.getEmail;
    entity.specialties = professional.getSpecialties;
    entity.services = professional.getServices;
    entity.clinicId = professional.getClinicId;
    entity.unitId = professional.getUnitId;
    entity.isDisabled = professional.getIsDisabled;
    entity.createdAt = new Date();
    entity.updatedAt = new Date();
    return entity;
  }
}

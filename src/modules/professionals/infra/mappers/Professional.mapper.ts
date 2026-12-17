import { Professional } from "../../domain/entities/Professional.entity";
import { ProfessionalEntity } from "../entities/Professional.entity";

export class ProfessionalMapper {
  static toDomain(raw: ProfessionalEntity): Professional {
    return Professional.restore({
      id: raw.id,
      name: raw.name,
      email: raw.email,
      color: raw.color ?? undefined,
      council: raw.council ?? undefined,
      uf: raw.uf ?? undefined,
      number: raw.number ?? undefined,
      specialties: raw.specialties,
      services: raw.services,
      professionalServices: (raw.professionalServices ?? []).map((s) => ({ serviceId: s.serviceId, durationMin: s.durationMin ?? undefined, price: s.price ?? undefined })),
      clinicId: raw.clinicId,
      unitId: raw.unitId,
      isDisabled: raw.isDisabled,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  static toPersistence(professional: Professional): ProfessionalEntity {
    const entity = new ProfessionalEntity();
    entity.id = professional.id;
    entity.name = professional.name;
    entity.email = professional.email;
    entity.color = professional.color;
    entity.council = professional.council;
    entity.uf = professional.uf;
    entity.number = professional.number;
    entity.specialties = professional.specialties;
    entity.services = professional.services;
    entity.clinicId = professional.clinicId;
    entity.unitId = professional.unitId;
    entity.isDisabled = professional.isDisabled;
    entity.createdAt = professional.createdAt;
    entity.updatedAt = professional.updatedAt;

    return entity;
  }
}

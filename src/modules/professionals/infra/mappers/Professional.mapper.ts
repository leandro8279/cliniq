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
    });
  }

  static toPersistence(professional: Professional): ProfessionalEntity {
    const entity = new ProfessionalEntity();
    entity.id = professional.getId;
    entity.name = professional.getName;
    entity.email = professional.getEmail;
    entity.color = professional.getColor;
    entity.council = professional.getCouncil;
    entity.uf = professional.getUf;
    entity.number = professional.getNumber;
    entity.specialties = professional.getSpecialties;
    entity.services = professional.getServices;

    // Precisamos ajustar para persistir o relacionamento, mas o mapper deve lidar com isso
    // Deixaremos para a Etapa 3 ajustar a infraestrutura de gravação completa

    entity.clinicId = professional.getClinicId;
    entity.unitId = professional.getUnitId;
    entity.isDisabled = professional.getIsDisabled;

    // As datas devem ser parte do estado da entidade de domínio (a restaurar ou criar)
    // Se a entidade não tem createdAt/updatedAt no domínio, precisamos adicioná-las lá na Etapa 2
    // Por hora, manteremos a correção de não sobrescrever se possível,
    // mas se o domínio não provê, não temos como persistir o valor correto.
    // O requisito é: "O domínio deve carregar createdAt/updatedAt".
    // Vamos adicionar os campos na entidade de domínio na Etapa 2.

    return entity;
  }
}

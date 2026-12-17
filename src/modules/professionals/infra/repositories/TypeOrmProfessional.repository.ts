import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";
import { ProfessionalEntity } from "@/modules/professionals/infra/entities/Professional.entity";
import { ProfessionalMapper } from "@/modules/professionals/infra/mappers/Professional.mapper";

import { DataSource, Repository } from "typeorm";
import { Tenant } from "@/shared/types/Tenant.types";

export class TypeOrmProfessionalRepository implements IProfessionalRepository {
  private readonly repository: Repository<ProfessionalEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProfessionalEntity);
  }

  async findById(tenant: Tenant, id: string): Promise<Professional | null> {
    const entity = await this.repository.findOne({ where: { id, clinicId: tenant.clinicId, unitId: tenant.unitId }, relations: { professionalServices: true } });
    if (!entity) return null;
    return ProfessionalMapper.toDomain(entity);
  }

  async findByEmail(tenant: Tenant, email: string): Promise<Professional | null> {
    const entity = await this.repository.findOne({ where: { email, clinicId: tenant.clinicId, unitId: tenant.unitId }, relations: { professionalServices: true } });
    if (!entity) return null;
    return ProfessionalMapper.toDomain(entity);
  }

  async findByCouncil(tenant: Tenant, props: { council: string; uf: string; number: string }): Promise<Professional | null> {
    const entity = await this.repository.findOne({
      where: { council: props.council, uf: props.uf, number: props.number, clinicId: tenant.clinicId, unitId: tenant.unitId },
      relations: { professionalServices: true },
    });
    if (!entity) return null;
    return ProfessionalMapper.toDomain(entity);
  }

  async save(professional: Professional): Promise<void> {
    const entity = ProfessionalMapper.toPersistence(professional);
    await this.repository.save(entity);
  }

  async list(tenant: Tenant, props: { search?: string; specialty?: string; active?: boolean }): Promise<Professional[]> {
    const query = this.repository
      .createQueryBuilder("professional")
      .where("professional.clinicId = :clinicId", { clinicId: tenant.clinicId })
      .andWhere("professional.unitId = :unitId", { unitId: tenant.unitId });

    if (props.search) {
      query.andWhere("professional.name ILIKE :search", { search: `%${props.search}%` });
    }
    if (props.specialty) {
      query.andWhere(":specialty = ANY(professional.specialties)", { specialty: props.specialty });
    }
    if (props.active !== undefined) {
      query.andWhere("professional.isDisabled = :isDisabled", { isDisabled: !props.active });
    }

    const entities = await query.getMany();
    return entities.map(ProfessionalMapper.toDomain);
  }

  async countFutureAppointments(tenant: Tenant, professionalId: string): Promise<number> {
    // This requires access to appointments module. Placeholder.
    return 0;
  }
}

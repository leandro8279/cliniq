import { DataSource, Repository } from "typeorm";
import { ProfessionalAvailabilityEntity } from "@/modules/professionals/infra/entities/ProfessionalAvailability.entity";
import { IProfessionalAvailabilityRepository } from "@/modules/professionals/domain/repositories/ProfessionalAvailabilityRepository.interface";
import { ProfessionalAvailability } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";
import { ProfessionalAvailabilityMapper } from "@/modules/professionals/infra/mappers/ProfessionalAvailability.mapper";

export class TypeOrmProfessionalAvailabilityRepository implements IProfessionalAvailabilityRepository {
  private readonly repository: Repository<ProfessionalAvailabilityEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProfessionalAvailabilityEntity);
  }

  async findByProfessionalId(professionalId: string, unitId: string): Promise<ProfessionalAvailability | null> {
    const entity = await this.repository.findOne({ where: { professionalId, unitId } });
    return entity ? ProfessionalAvailabilityMapper.toDomain(entity) : null;
  }

  async save(availability: ProfessionalAvailability): Promise<void> {
    const persistence = ProfessionalAvailabilityMapper.toPersistence(availability);

    const existing = await this.repository.findOne({ where: { id: persistence.id } });

    if (existing) {
      await this.repository.update(persistence.id, { ...persistence, updatedAt: new Date() });
    } else {
      await this.repository.save({ ...persistence, createdAt: new Date(), updatedAt: new Date() });
    }
  }
}

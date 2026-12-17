import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Professional } from "../../domain/entities/Professional.entity";
import { IProfessionalRepository } from "../../domain/repositories/ProfessionalRepository.interface";
import { ProfessionalEntity } from "../entities/Professional.entity";
import { ProfessionalMapper } from "../mappers/Professional.mapper";

@Injectable()
export class TypeOrmProfessionalRepository implements IProfessionalRepository {
  constructor(
    @InjectRepository(ProfessionalEntity)
    private readonly repository: Repository<ProfessionalEntity>,
  ) {}

  async findById(id: string): Promise<Professional | null> {
    const entity = await this.repository.findOne({ where: { id }, relations: { professionalServices: true } });
    if (!entity) return null;
    return ProfessionalMapper.toDomain(entity);
  }

  async findByEmail(email: string): Promise<Professional | null> {
    const entity = await this.repository.findOne({ where: { email }, relations: { professionalServices: true } });
    if (!entity) return null;
    return ProfessionalMapper.toDomain(entity);
  }

  async findByCouncil(props: { council: string; uf: string; number: string; clinicId: string }): Promise<Professional | null> {
    const entity = await this.repository.findOne({ where: { council: props.council, uf: props.uf, number: props.number, clinicId: props.clinicId }, relations: { professionalServices: true } });
    if (!entity) return null;
    return ProfessionalMapper.toDomain(entity);
  }

  async save(professional: Professional): Promise<void> {
    const entity = ProfessionalMapper.toPersistence(professional);
    await this.repository.save(entity);
  }

  async list(props: { clinicId: string; search?: string; specialty?: string; active?: boolean }): Promise<Professional[]> {
    const query = this.repository.createQueryBuilder("professional").where("professional.clinicId = :clinicId", { clinicId: props.clinicId });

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

  async countFutureAppointments(professionalId: string): Promise<number> {
    // This requires access to appointments module, which I don't have implemented yet.
    // Assuming a placeholder for now.
    return 0;
  }
}

import { Name } from "@/modules/names/domain/entities/Name.entity";
import { INameRepository, ListNamesParams } from "@/modules/names/domain/repositories/NameRepository.interface";
import { NameEntity } from "@/modules/names/infra/entities/Name.entity";
import { NameMapper } from "@/modules/names/infra/mappers/Name.mapper";

import type { WithMeta } from "@/shared/types/Pagination.types";
import type { Tenant } from "@/shared/types/Tenant.types";
import { buildPaginatedResult, getSkip } from "@/shared/utils/Pagination";

import { DataSource, ILike, Repository } from "typeorm";

export class TypeOrmNameRepository implements INameRepository {
  private readonly repository: Repository<NameEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(NameEntity);
  }

  async findById({ clinicId, unitId }: Tenant, id: string): Promise<Name | null> {
    const row = await this.repository.findOne({ where: { id, clinicId, unitId } });
    return row ? NameMapper.toDomain(row) : null;
  }

  async findByName({ clinicId, unitId }: Tenant, name: string): Promise<Name | null> {
    const row = await this.repository
      .createQueryBuilder("n")
      .where("n.clinicId = :clinicId AND n.unitId = :unitId AND lower(n.name) = lower(:name)", { clinicId, unitId, name })
      .getOne();
    return row ? NameMapper.toDomain(row) : null;
  }

  async findAll(params: ListNamesParams): Promise<WithMeta<Name[]>> {
    const [rows, total] = await this.repository.findAndCount({
      where: { clinicId: params.clinicId, unitId: params.unitId, ...(params.name && { name: ILike(`%${params.name}%`) }) },
      skip: getSkip(params),
      take: params.limit,
      order: { createdAt: "DESC" },
    });

    return buildPaginatedResult(rows.map(NameMapper.toDomain), total, params);
  }

  create(name: Name): Promise<Name> {
    return this.save(name);
  }

  async save(name: Name): Promise<Name> {
    const saved = await this.repository.save(NameMapper.toPersistence(name));
    return NameMapper.toDomain(saved);
  }

  async delete({ clinicId, unitId }: Tenant, id: string): Promise<void> {
    await this.repository.delete({ id, clinicId, unitId });
  }
}

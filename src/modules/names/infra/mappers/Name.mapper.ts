import { Name } from "@/modules/names/domain/entities/Name.entity";
import { NameEntity } from "@/modules/names/infra/entities/Name.entity";

export class NameMapper {
  static toDomain(row: NameEntity): Name {
    return Name.restore({ id: row.id, clinicId: row.clinicId, unitId: row.unitId, name: row.name, createdAt: row.createdAt, updatedAt: row.updatedAt });
  }

  static toPersistence(entity: Name): NameEntity {
    return Object.assign(new NameEntity(), { id: entity.id, clinicId: entity.clinicId, unitId: entity.unitId, name: entity.name, createdAt: entity.createdAt, updatedAt: entity.updatedAt });
  }
}

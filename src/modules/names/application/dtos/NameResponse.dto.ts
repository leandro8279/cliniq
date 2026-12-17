import { Name } from "@/modules/names/domain/entities/Name.entity";

export interface NameResponseDTO {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export function toNameResponse(entity: Name): NameResponseDTO {
  return { id: entity.id, name: entity.name, createdAt: entity.createdAt.toISOString(), updatedAt: entity.updatedAt.toISOString() };
}

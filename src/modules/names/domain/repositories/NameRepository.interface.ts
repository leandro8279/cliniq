import { Name } from "@/modules/names/domain/entities/Name.entity";

import type { ITenantRepository } from "@/shared/interfaces/TenantRepository.interface";
import type { PaginationParams, WithMeta } from "@/shared/types/Pagination.types";
import type { Tenant } from "@/shared/types/Tenant.types";

export const NAME_REPOSITORY = Symbol("NAME_REPOSITORY");

export interface ListNamesParams extends PaginationParams, Tenant {
  name?: string;
}

export interface INameRepository extends ITenantRepository<Name> {
  findByName(tenant: Tenant, name: string): Promise<Name | null>;
  findAll(params: ListNamesParams): Promise<WithMeta<Name[]>>;
}

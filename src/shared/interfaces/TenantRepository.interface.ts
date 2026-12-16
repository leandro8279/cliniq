import type { Tenant } from "@/shared/types/Tenant.types";

export interface ITenantRepository<T> {
  findById(tenant: Tenant, id: string): Promise<T | null>;
  create(entity: T): Promise<T>;
  save(entity: T): Promise<T>;
  delete(tenant: Tenant, id: string): Promise<void>;
}

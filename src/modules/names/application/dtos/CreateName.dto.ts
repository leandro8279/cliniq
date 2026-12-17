import type { Tenant } from "@/shared/types/Tenant.types";

export interface CreateNameDTO extends Tenant {
  name: string;
}

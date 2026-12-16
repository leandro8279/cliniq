import { SetMetadata } from "@nestjs/common";

export const ROLES = ["admin", "recepcao", "profissional"] as const;
export type Role = (typeof ROLES)[number];

export const ROLES_KEY = "roles";

// Uso: @Roles("admin", "recepcao"). Sem o decorator, o RolesGuard só exige autenticação.
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

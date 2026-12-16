import { createParamDecorator, UnauthorizedException, type ExecutionContext } from "@nestjs/common";

import type { AuthenticatedRequest } from "@/shared/auth/auth.guard";
import type { Tenant } from "@/shared/types/Tenant.types";

// O tenant vem sempre do token, nunca do body ou da query.
export const CurrentTenant = createParamDecorator((_data: unknown, context: ExecutionContext): Tenant => {
  const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();
  if (!user) throw new UnauthorizedException("Não autenticado");
  return { clinicId: user.clinicId, unitId: user.unitId };
});

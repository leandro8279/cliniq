import { ForbiddenException, Injectable, UnauthorizedException, type CanActivate, type ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";

import type { AuthenticatedRequest } from "@/shared/auth/auth.guard";
import { ROLES_KEY, type Role } from "@/shared/auth/roles.decorator";

// Precisa rodar depois do AuthGuard: @UseGuards(AuthGuard, RolesGuard).
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<Role[] | undefined>(ROLES_KEY, [context.getHandler(), context.getClass()]);
    if (!required?.length) return true;

    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!user) throw new UnauthorizedException("Não autenticado");
    if (!required.includes(user.role)) throw new ForbiddenException("Sem permissão para esta ação");
    return true;
  }
}

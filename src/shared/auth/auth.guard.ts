import { Inject, Injectable, UnauthorizedException, type CanActivate, type ExecutionContext } from "@nestjs/common";

import type { Request } from "express";

import { TOKEN_PROVIDER, type ITokenProvider, type TokenPayload } from "@/shared/providers/Token/TokenProvider.interface";

export type AuthenticatedRequest = Request & { user?: TokenPayload };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(@Inject(TOKEN_PROVIDER) private readonly tokens: ITokenProvider) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token: unknown = request.cookies?.access_token;
    const user = typeof token === "string" ? this.tokens.verifyAccessToken(token) : null;
    if (!user) throw new UnauthorizedException("Não autenticado");

    request.user = user;
    return true;
  }
}

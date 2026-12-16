import type { Tenant } from "@/shared/types/Tenant.types";

export const TOKEN_PROVIDER = Symbol("TOKEN_PROVIDER");

export type Role = "admin" | "recepcao" | "profissional";

export interface TokenPayload extends Tenant {
  sub: string;
  role: Role;
}

export interface ITokenProvider {
  generateAccessToken(payload: TokenPayload): string;
  generateRefreshToken(payload: { sub: string }): string;
  verifyAccessToken(token: string): TokenPayload | null;
  verifyRefreshToken(token: string): { sub: string } | null;
}

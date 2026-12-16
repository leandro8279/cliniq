import { JwtService } from "@nestjs/jwt";

import type { ITokenProvider, TokenPayload } from "./TokenProvider.interface";

const isTokenPayload = (value: object): value is TokenPayload =>
  "sub" in value &&
  typeof value.sub === "string" &&
  "clinicId" in value &&
  typeof value.clinicId === "string" &&
  "unitId" in value &&
  typeof value.unitId === "string" &&
  "role" in value &&
  (value.role === "admin" || value.role === "recepcao" || value.role === "profissional");

export class JwtTokenProvider implements ITokenProvider {
  private readonly jwt: JwtService;
  private readonly refreshJwt: JwtService;

  constructor(secret: string) {
    this.jwt = new JwtService({ secret, signOptions: { expiresIn: "15m", algorithm: "HS256" }, verifyOptions: { algorithms: ["HS256"] } });
    this.refreshJwt = new JwtService({ secret: secret + "_refresh", signOptions: { expiresIn: "30d", algorithm: "HS256" }, verifyOptions: { algorithms: ["HS256"] } });
  }

  generateAccessToken({ sub, role, clinicId, unitId }: TokenPayload): string {
    return this.jwt.sign({ sub, role, clinicId, unitId });
  }

  generateRefreshToken(payload: { sub: string }): string {
    return this.refreshJwt.sign(payload);
  }

  verifyAccessToken(token: string): TokenPayload | null {
    try {
      const payload = this.jwt.verify<object>(token);
      return isTokenPayload(payload) ? payload : null;
    } catch {
      return null;
    }
  }

  verifyRefreshToken(token: string): { sub: string } | null {
    try {
      const payload = this.refreshJwt.verify<{ sub: string }>(token);
      return payload && typeof payload.sub === "string" ? payload : null;
    } catch {
      return null;
    }
  }
}

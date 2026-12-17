import { User } from "@/modules/users/domain/entities/User.entity";

export interface LoginInput {
  email: string;
  password: string;
  remember?: boolean;
}

export interface LoginOutput {
  accessToken: string;
  refreshToken: string;
  user: { id: string; name: string; role: string; units: string[] };
}

export function toLoginResponse(accessToken: string, refreshToken: string, user: User): LoginOutput {
  return { accessToken, refreshToken, user: { id: user.getId, name: user.getName, role: user.getRole, units: user.getUnits } };
}

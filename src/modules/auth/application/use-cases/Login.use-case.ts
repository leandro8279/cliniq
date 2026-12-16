import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { ITokenProvider } from "@/shared/providers/Token/TokenProvider.interface";
import { UnauthorizedException, HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import type { Role } from "@/shared/providers/Token/TokenProvider.interface";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import { TOKEN_PROVIDER } from "@/shared/providers/Token/TokenProvider.interface";
import { HASH_PROVIDER } from "@/shared/providers/Hash/HashProvider.interface";
import type { IHashProvider } from "@/shared/providers/Hash/HashProvider.interface";
import type { LoginDTO } from "../dtos/Login.dto";

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(TOKEN_PROVIDER)
    private readonly tokenProvider: ITokenProvider,
    @Inject(HASH_PROVIDER)
    private readonly hashProvider: IHashProvider,
  ) {}

  public async execute(data: LoginDTO): Promise<{ accessToken: string; refreshToken: string; user: { id: string; name: string; role: string; units: string[] } }> {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new UnauthorizedException({ code: "INVALID_CREDENTIALS", message: "Credenciais inválidas" });
    }

    const passwordMatch = await this.hashProvider.compareHash(data.password, user.getPassword);
    if (!passwordMatch) {
      throw new UnauthorizedException({ code: "INVALID_CREDENTIALS", message: "Credenciais inválidas" });
    }

    if (user.getIsDisabled) {
      throw new HttpException({ code: "USER_DISABLED", message: "Usuário desativado" }, HttpStatus.UNPROCESSABLE_ENTITY);
    }

    const accessToken = this.tokenProvider.generateAccessToken({ sub: user.getId, clinicId: user.getClinicId, unitId: user.getUnitId, role: user.getRole as Role });

    const refreshToken = this.tokenProvider.generateRefreshToken({ sub: user.getId });

    return { accessToken, refreshToken, user: { id: user.getId, name: user.getName, role: user.getRole, units: user.getUnits } };
  }
}

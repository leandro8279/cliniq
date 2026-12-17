import { Injectable, Inject, UnauthorizedException, HttpException, HttpStatus } from "@nestjs/common";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { TOKEN_PROVIDER } from "@/shared/providers/Token/TokenProvider.interface";
import type { ITokenProvider, Role } from "@/shared/providers/Token/TokenProvider.interface";

@Injectable()
export class SetActiveUnitUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(TOKEN_PROVIDER)
    private readonly tokenProvider: ITokenProvider,
  ) {}

  async execute(userId: string, unitId: string): Promise<{ accessToken: string }> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }

    const units = user.getUnits;
    if (!units.includes(unitId)) {
      throw new HttpException({ code: "UNIT_FORBIDDEN", message: "Usuário não pertence a esta unidade" }, HttpStatus.FORBIDDEN);
    }

    const accessToken = this.tokenProvider.generateAccessToken({ sub: user.getId, clinicId: user.getClinicId, unitId: unitId, role: user.getRole as Role });

    return { accessToken };
  }
}

import { Injectable, Inject, UnauthorizedException, HttpException, HttpStatus } from "@nestjs/common";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { SetActiveUnitInput, SetActiveUnitOutput, toSetActiveUnitResponse } from "../dtos/SetActiveUnit.dto";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";
import { TOKEN_PROVIDER } from "@/shared/providers/Token/TokenProvider.interface";
import type { ITokenProvider, Role } from "@/shared/providers/Token/TokenProvider.interface";

@Injectable()
export class SetActiveUnitUseCase implements IUseCase<SetActiveUnitInput, SetActiveUnitOutput> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(TOKEN_PROVIDER)
    private readonly tokenProvider: ITokenProvider,
  ) {}

  async execute(input: SetActiveUnitInput): Promise<SetActiveUnitOutput> {
    const user = await this.userRepository.findById(input.userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }

    const units = user.getUnits;
    if (!units.includes(input.unitId)) {
      throw new HttpException({ code: "UNIT_FORBIDDEN", message: "Usuário não pertence a esta unidade" }, HttpStatus.FORBIDDEN);
    }

    const accessToken = this.tokenProvider.generateAccessToken({
      sub: user.getId,
      clinicId: user.getClinicId,
      unitId: input.unitId,
      role: user.getRole as Role,
    });

    return toSetActiveUnitResponse(accessToken);
  }
}

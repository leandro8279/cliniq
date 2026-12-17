import { HttpException, HttpStatus, UnauthorizedException } from "@nestjs/common";

import { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { ITokenProvider, Role } from "@/shared/providers/Token/TokenProvider.interface";

import { SetActiveUnitInput, SetActiveUnitOutput, toSetActiveUnitResponse } from "../dtos/SetActiveUnit.dto";

export const SET_ACTIVE_UNIT_USE_CASE = Symbol("SET_ACTIVE_UNIT_USE_CASE");

export class SetActiveUnitUseCase implements IUseCase<SetActiveUnitInput, SetActiveUnitOutput> {
  constructor(
    private readonly userRepository: IUserRepository,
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

    const accessToken = this.tokenProvider.generateAccessToken({ sub: user.getId, clinicId: user.getClinicId, unitId: input.unitId, role: user.getRole as Role });

    return toSetActiveUnitResponse(accessToken);
  }
}

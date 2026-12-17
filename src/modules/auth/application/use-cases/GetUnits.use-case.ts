import { UnauthorizedException } from "@nestjs/common";

import { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

import { GetUnitsInput, GetUnitsOutput, toUnitsResponse } from "../dtos/GetUnits.dto";

export const GET_UNIT_USE_CASE = Symbol("GET_UNIT_USE_CASE");

export class GetUnitsUseCase implements IUseCase<GetUnitsInput, GetUnitsOutput> {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(input: GetUnitsInput): Promise<GetUnitsOutput> {
    const user = await this.userRepository.findById(input.userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }
    return toUnitsResponse(user.getUnits);
  }
}

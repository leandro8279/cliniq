import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { GetUnitsInput, GetUnitsOutput, toUnitsResponse } from "../dtos/GetUnits.dto";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

@Injectable()
export class GetUnitsUseCase implements IUseCase<GetUnitsInput, GetUnitsOutput> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(input: GetUnitsInput): Promise<GetUnitsOutput> {
    const user = await this.userRepository.findById(input.userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }
    return toUnitsResponse(user.getUnits);
  }
}

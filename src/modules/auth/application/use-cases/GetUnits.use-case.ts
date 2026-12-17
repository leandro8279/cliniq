import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";

import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";

import type { IUserRepository } from "@/modules/users/domain/repositories/UserRepository.interface";

@Injectable()
export class GetUnitsUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(userId: string): Promise<string[]> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UnauthorizedException({ code: "USER_NOT_FOUND", message: "Usuário não encontrado" });
    }
    return user.getUnits;
  }
}

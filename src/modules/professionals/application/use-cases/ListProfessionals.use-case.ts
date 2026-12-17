import { Inject, Injectable } from "@nestjs/common";

import { ListProfessionalsInput, ListProfessionalsOutput, toListProfessionalsResponse } from "@/modules/professionals/application/dtos/ListProfessionals.dto";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

@Injectable()
export class ListProfessionalsUseCase implements IUseCase<ListProfessionalsInput, ListProfessionalsOutput> {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(input: ListProfessionalsInput): Promise<ListProfessionalsOutput> {
    const professionals = await this.professionalRepository.list(input);
    return toListProfessionalsResponse(professionals);
  }
}

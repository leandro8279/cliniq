import { ListProfessionalsInput, ListProfessionalsOutput, toListProfessionalsResponse } from "@/modules/professionals/application/dtos/ListProfessionals.dto";
import { IProfessionalRepository } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

export const LIST_PROFESSIONAL_USE_CASE = Symbol("LIST_PROFESSIONAL_USE_CASE");

export class ListProfessionalsUseCase implements IUseCase<ListProfessionalsInput, ListProfessionalsOutput> {
  constructor(private readonly professionalRepository: IProfessionalRepository) {}

  async execute(input: ListProfessionalsInput): Promise<ListProfessionalsOutput> {
    const professionals = await this.professionalRepository.list(input);
    return toListProfessionalsResponse(professionals);
  }
}

import { Inject, Injectable } from "@nestjs/common";

import { ListProfessionalsDTO } from "@/modules/professionals/application/dtos/ListProfessionals.dto";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

@Injectable()
export class ListProfessionalsUseCase implements IUseCase<ListProfessionalsDTO, Professional[]> {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(props: ListProfessionalsDTO): Promise<Professional[]> {
    return this.professionalRepository.list(props);
  }
}

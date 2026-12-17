import { Inject, Injectable } from "@nestjs/common";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

@Injectable()
export class ListProfessionalsUseCase {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(props: { clinicId: string; search?: string; specialty?: string; active?: boolean }): Promise<Professional[]> {
    return this.professionalRepository.list(props);
  }
}

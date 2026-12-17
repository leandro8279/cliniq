import { Inject, Injectable } from "@nestjs/common";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

@Injectable()
export class CreateProfessionalUseCase {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(props: { name: string; email: string; specialties: string[]; services: string[]; clinicId: string; unitId: string }): Promise<Professional> {
    const professional = Professional.create(props);
    await this.professionalRepository.save(professional);
    return professional;
  }
}

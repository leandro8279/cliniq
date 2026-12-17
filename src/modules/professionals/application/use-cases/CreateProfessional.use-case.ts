import { Inject, Injectable, BadRequestException } from "@nestjs/common";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { CreateProfessionalRequestDto } from "@/modules/professionals/presentation/dtos/CreateProfessionalRequest.dto";

@Injectable()
export class CreateProfessionalUseCase implements IUseCase<CreateProfessionalRequestDto & { clinicId: string }, Professional> {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(props: CreateProfessionalRequestDto & { clinicId: string }): Promise<Professional> {
    if (props.council && props.uf && props.number) {
      const existing = await this.professionalRepository.findByCouncil({ council: props.council, uf: props.uf, number: props.number, clinicId: props.clinicId });
      if (existing) {
        throw new BadRequestException("Já existe um profissional registrado com este conselho, UF e número");
      }
    }

    const professional = Professional.create({ ...props, professionalServices: props.professionalServices ?? [] });
    await this.professionalRepository.save(professional);
    return professional;
  }
}

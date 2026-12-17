import { Inject, Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

@Injectable()
export class UpdateProfessionalUseCase {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(props: {
    id: string;
    clinicId: string;
    name?: string;
    email?: string;
    color?: string;
    council?: string;
    uf?: string;
    number?: string;
    specialties?: string[];
    services?: string[];
    professionalServices?: { serviceId: string; durationMin?: number; price?: number }[];
  }): Promise<Professional> {
    const professional = await this.professionalRepository.findById(props.id);
    if (!professional || professional.getClinicId !== props.clinicId) {
      throw new NotFoundException("Profissional não encontrado");
    }

    if (props.council && props.uf && props.number) {
      const existing = await this.professionalRepository.findByCouncil({ council: props.council, uf: props.uf, number: props.number, clinicId: props.clinicId });
      if (existing && existing.getId !== props.id) {
        throw new BadRequestException("Já existe um profissional registrado com este conselho, UF e número");
      }
    }

    const updatedProfessional = Professional.restore({
      id: professional.getId,
      name: props.name ?? professional.getName,
      email: props.email ?? professional.getEmail,
      color: props.color ?? professional.getColor,
      council: props.council ?? professional.getCouncil,
      uf: props.uf ?? professional.getUf,
      number: props.number ?? professional.getNumber,
      specialties: props.specialties ?? professional.getSpecialties,
      services: props.services ?? professional.getServices,
      professionalServices: props.professionalServices ?? professional.getProfessionalServices,
      clinicId: professional.getClinicId,
      unitId: professional.getUnitId,
      isDisabled: professional.getIsDisabled,
    });

    await this.professionalRepository.save(updatedProfessional);
    return updatedProfessional;
  }
}

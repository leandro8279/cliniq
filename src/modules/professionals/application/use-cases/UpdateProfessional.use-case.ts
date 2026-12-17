import { Inject, Injectable, BadRequestException, NotFoundException } from "@nestjs/common";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { UpdateProfessionalInput, UpdateProfessionalOutput, toUpdateProfessionalResponse } from "../dtos/UpdateProfessional.dto";

@Injectable()
export class UpdateProfessionalUseCase implements IUseCase<UpdateProfessionalInput, UpdateProfessionalOutput> {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(input: UpdateProfessionalInput): Promise<UpdateProfessionalOutput> {
    const professional = await this.professionalRepository.findById(input.id);
    if (!professional || professional.getClinicId !== input.clinicId) {
      throw new NotFoundException("Profissional não encontrado");
    }

    if (input.council && input.uf && input.number) {
      const existing = await this.professionalRepository.findByCouncil({ council: input.council, uf: input.uf, number: input.number, clinicId: input.clinicId });
      if (existing && existing.getId !== input.id) {
        throw new BadRequestException("Já existe um profissional registrado com este conselho, UF e número");
      }
    }

    const updatedProfessional = Professional.restore({
      id: professional.getId,
      name: input.name ?? professional.getName,
      email: input.email ?? professional.getEmail,
      color: input.color ?? professional.getColor,
      council: input.council ?? professional.getCouncil,
      uf: input.uf ?? professional.getUf,
      number: input.number ?? professional.getNumber,
      specialties: input.specialties ?? professional.getSpecialties,
      services: input.services ?? professional.getServices,
      professionalServices: input.professionalServices ?? professional.getProfessionalServices,
      clinicId: professional.getClinicId,
      unitId: professional.getUnitId,
      isDisabled: professional.getIsDisabled,
    });

    await this.professionalRepository.save(updatedProfessional);
    return toUpdateProfessionalResponse(updatedProfessional);
  }
}

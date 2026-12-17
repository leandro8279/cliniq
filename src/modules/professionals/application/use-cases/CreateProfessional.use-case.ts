import { BadRequestException, Inject, Injectable } from "@nestjs/common";

import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

import { CreateProfessionalInput, CreateProfessionalOutput, toCreateProfessionalResponse } from "../dtos/CreateProfessional.dto";

@Injectable()
export class CreateProfessionalUseCase implements IUseCase<CreateProfessionalInput, CreateProfessionalOutput> {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(input: CreateProfessionalInput): Promise<CreateProfessionalOutput> {
    if (input.council && input.uf && input.number) {
      const existing = await this.professionalRepository.findByCouncil({ council: input.council, uf: input.uf, number: input.number, clinicId: input.clinicId });
      if (existing) {
        throw new BadRequestException("Já existe um profissional registrado com este conselho, UF e número");
      }
    }

    const professional = Professional.create({ ...input, professionalServices: input.professionalServices ?? [] });
    await this.professionalRepository.save(professional);
    return toCreateProfessionalResponse(professional);
  }
}

import { ConflictException } from "@nestjs/common";

import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { IProfessionalRepository } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

import { CreateProfessionalInput, CreateProfessionalOutput, toProfessionalResponse } from "../dtos/CreateProfessional.dto";

export const CREATE_PROFESSIONAL_USE_CASE = Symbol("CREATE_PROFESSIONAL_USE_CASE");

export class CreateProfessionalUseCase implements IUseCase<CreateProfessionalInput, CreateProfessionalOutput> {
  constructor(private readonly professionalRepository: IProfessionalRepository) {}

  async execute(input: CreateProfessionalInput): Promise<CreateProfessionalOutput> {
    const emailExists = await this.professionalRepository.findByEmail(input, input.email);
    if (emailExists) {
      throw new ConflictException({ code: "EMAIL_ALREADY_EXISTS", message: "E-mail já cadastrado" });
    }

    if (input.council && input.uf && input.number) {
      const existing = await this.professionalRepository.findByCouncil(input, { council: input.council, uf: input.uf, number: input.number });
      if (existing) {
        throw new ConflictException({ code: "COUNCIL_ALREADY_EXISTS", message: "Já existe um profissional registrado com este conselho, UF e número" });
      }
    }

    const professional = Professional.create({ ...input, professionalServices: input.professionalServices ?? [] });
    await this.professionalRepository.save(professional);
    return toProfessionalResponse(professional);
  }
}

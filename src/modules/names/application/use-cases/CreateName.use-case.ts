import { ConflictException } from "@nestjs/common";

import { CreateNameDTO } from "@/modules/names/application/dtos/CreateName.dto";
import { NameResponseDTO, toNameResponse } from "@/modules/names/application/dtos/NameResponse.dto";
import { Name } from "@/modules/names/domain/entities/Name.entity";
import { INameRepository } from "@/modules/names/domain/repositories/NameRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

export const CREATE_NAME_USE_CASE = Symbol("CREATE_NAME_USE_CASE");

export class CreateNameUseCase implements IUseCase<CreateNameDTO, NameResponseDTO> {
  constructor(private readonly nameRepository: INameRepository) {}

  async execute(input: CreateNameDTO): Promise<NameResponseDTO> {
    const name = Name.create(input);
    const existing = await this.nameRepository.findByName(input, name.name);
    if (existing) throw new ConflictException({ code: "NAME_ALREADY_EXISTS", message: "Nome já cadastrado" });

    return toNameResponse(await this.nameRepository.create(name));
  }
}

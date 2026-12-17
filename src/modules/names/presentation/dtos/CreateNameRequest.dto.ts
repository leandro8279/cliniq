import { ApiProperty } from "@nestjs/swagger";

import { Transform } from "class-transformer";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

import type { CreateNameDTO } from "@/modules/names/application/dtos/CreateName.dto";

export class CreateNameRequestDto implements Pick<CreateNameDTO, "name"> {
  @ApiProperty({ description: "Nome do registro", example: "Maria Silva", maxLength: 150 })
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString({ message: "name deve ser uma string" })
  @IsNotEmpty({ message: "name é obrigatório" })
  @MaxLength(150, { message: "name deve ter no máximo 150 caracteres" })
  name!: string;
}

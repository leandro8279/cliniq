import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsUUID } from "class-validator";

export class SetActiveUnitRequestDto {
  @ApiProperty({ example: "123e4567-e89b-12d3-a456-426614174000" })
  @IsNotEmpty({ message: "O ID da unidade é obrigatório" })
  @IsUUID("4", { message: "O ID da unidade deve ser um UUID válido" })
  unitId!: string;
}

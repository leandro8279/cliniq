import { ApiProperty } from "@nestjs/swagger";

import type { NameResponseDTO } from "@/modules/names/application/dtos/NameResponse.dto";

export class NameResponseDoc implements NameResponseDTO {
  @ApiProperty({ format: "uuid" })
  id!: string;

  @ApiProperty({ example: "Maria Silva" })
  name!: string;

  @ApiProperty({ format: "date-time" })
  createdAt!: string;

  @ApiProperty({ format: "date-time" })
  updatedAt!: string;
}

import { ApiProperty } from "@nestjs/swagger";

export class GetUnitsResponseDoc {
  @ApiProperty({ example: ["123e4567-e89b-12d3-a456-426614174000", "987f6543-e21a-34c5-b678-123456789abc"] })
  units!: string[];
}

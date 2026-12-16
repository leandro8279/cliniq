import { ApiProperty } from "@nestjs/swagger";

export class UserResponseDoc {
  @ApiProperty({ example: "123e4567-e89b-12d3-a456-426614174000" })
  id!: string;

  @ApiProperty({ example: "Doutor Silva" })
  name!: string;

  @ApiProperty({ example: "profissional" })
  role!: string;

  @ApiProperty({ example: ["123e4567-e89b-12d3-a456-426614174000"] })
  units!: string[];
}

export class MeResponseDoc {
  @ApiProperty({ type: UserResponseDoc })
  user!: UserResponseDoc;
}

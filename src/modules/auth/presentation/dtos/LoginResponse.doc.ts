import { ApiProperty } from "@nestjs/swagger";

export class LoginResponseDoc {
  @ApiProperty()
  user!: { id: string; name: string; role: string; units: string[] };
}

import { IsEmail, IsNotEmpty, IsBoolean, IsOptional, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class LoginRequestDto {
  @ApiProperty({ example: "admin@cliniq.com" })
  @IsEmail({}, { message: "E-mail inválido" })
  @IsNotEmpty({ message: "O e-mail é obrigatório" })
  email!: string;

  @ApiProperty({ example: "senhaSegura123" })
  @IsString()
  @IsNotEmpty({ message: "A senha é obrigatória" })
  password!: string;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  remember?: boolean;
}

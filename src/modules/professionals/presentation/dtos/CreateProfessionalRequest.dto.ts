import { IsArray, IsEmail, IsNotEmpty, IsString, IsUUID } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateProfessionalRequestDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  specialties!: string[];

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  services!: string[];

  @ApiProperty()
  @IsNotEmpty()
  @IsUUID()
  unitId!: string;
}

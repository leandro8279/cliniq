import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString, IsUUID, ValidateNested, Matches, IsNumber } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { ProfessionalServiceDto } from "./ProfessionalService.dto";

export class CreateProfessionalRequestDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name!: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({ description: "Hex color code" })
  @IsOptional()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  color?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  council?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  uf?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  number?: string;

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  specialties!: string[];

  @ApiProperty()
  @IsArray()
  @IsString({ each: true })
  services!: string[];

  @ApiPropertyOptional({ type: [ProfessionalServiceDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProfessionalServiceDto)
  professionalServices?: ProfessionalServiceDto[];

  @ApiProperty()
  @IsNotEmpty()
  @IsUUID()
  unitId!: string;
}

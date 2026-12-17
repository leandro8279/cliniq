import { ApiProperty } from "@nestjs/swagger";
import { ProfessionalServiceDto } from "../../presentation/dtos/ProfessionalService.dto";
import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";

export class ProfessionalResponseDTO {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty()
  email!: string;

  @ApiProperty({ required: false })
  color?: string;

  @ApiProperty({ required: false })
  council?: string;

  @ApiProperty({ required: false })
  uf?: string;

  @ApiProperty({ required: false })
  number?: string;

  @ApiProperty()
  specialties!: string[];

  @ApiProperty()
  services!: string[];

  @ApiProperty({ type: [ProfessionalServiceDto] })
  professionalServices!: ProfessionalServiceDto[];

  @ApiProperty()
  isDisabled!: boolean;
}

export function toProfessionalResponse(entity: Professional): ProfessionalResponseDTO {
  const dto = new ProfessionalResponseDTO();
  dto.id = entity.getId;
  dto.name = entity.getName;
  dto.email = entity.getEmail;
  dto.color = entity.getColor;
  dto.council = entity.getCouncil;
  dto.uf = entity.getUf;
  dto.number = entity.getNumber;
  dto.specialties = entity.getSpecialties;
  dto.services = entity.getServices;
  dto.professionalServices = entity.getProfessionalServices.map((s) => ({ serviceId: s.serviceId, durationMin: s.durationMin, price: s.price }));
  dto.isDisabled = entity.getIsDisabled;
  return dto;
}

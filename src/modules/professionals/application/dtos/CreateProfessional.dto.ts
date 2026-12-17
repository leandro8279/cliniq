import { Professional, ProfessionalService } from "../../domain/entities/Professional.entity";

export interface CreateProfessionalInput {
  name: string;
  email: string;
  color?: string;
  council?: string;
  uf?: string;
  number?: string;
  specialties: string[];
  services: string[];
  professionalServices?: ProfessionalService[];
  unitId: string;
  clinicId: string;
}

export interface CreateProfessionalOutput {
  id: string;
  name: string;
  email: string;
  color?: string;
  council?: string;
  uf?: string;
  number?: string;
  specialties: string[];
  services: string[];
  professionalServices: ProfessionalService[];
  clinicId: string;
  unitId: string;
  isDisabled: boolean;
}

export function toCreateProfessionalResponse(professional: Professional): CreateProfessionalOutput {
  return {
    id: professional.getId,
    name: professional.getName,
    email: professional.getEmail,
    color: professional.getColor,
    council: professional.getCouncil,
    uf: professional.getUf,
    number: professional.getNumber,
    specialties: professional.getSpecialties,
    services: professional.getServices,
    professionalServices: professional.getProfessionalServices,
    clinicId: professional.getClinicId,
    unitId: professional.getUnitId,
    isDisabled: professional.getIsDisabled,
  };
}

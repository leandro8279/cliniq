import type { Tenant } from "@/shared/types/Tenant.types";
import { Professional, ProfessionalService } from "../../domain/entities/Professional.entity";

export interface CreateProfessionalInput extends Tenant {
  name: string;
  email: string;
  color?: string;
  council?: string;
  uf?: string;
  number?: string;
  specialties: string[];
  services: string[];
  professionalServices?: ProfessionalService[];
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
  createdAt: string;
  updatedAt: string;
}

export function toProfessionalResponse(professional: Professional): CreateProfessionalOutput {
  return {
    id: professional.id,
    name: professional.name,
    email: professional.email,
    color: professional.color,
    council: professional.council,
    uf: professional.uf,
    number: professional.number,
    specialties: professional.specialties,
    services: professional.services,
    professionalServices: professional.professionalServices,
    clinicId: professional.clinicId,
    unitId: professional.unitId,
    isDisabled: professional.isDisabled,
    createdAt: professional.createdAt.toISOString(),
    updatedAt: professional.updatedAt.toISOString(),
  };
}

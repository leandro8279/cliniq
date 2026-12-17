import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { ProfessionalResponseDTO, toProfessionalResponse } from "./ProfessionalResponse.dto";

export interface UpdateProfessionalInput {
  id: string;
  clinicId: string;
  name?: string;
  email?: string;
  color?: string;
  council?: string;
  uf?: string;
  number?: string;
  specialties?: string[];
  services?: string[];
  professionalServices?: { serviceId: string; durationMin?: number; price?: number }[];
}

export type UpdateProfessionalOutput = ProfessionalResponseDTO;

export function toUpdateProfessionalResponse(professional: Professional): UpdateProfessionalOutput {
  return toProfessionalResponse(professional);
}

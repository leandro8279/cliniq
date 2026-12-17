import { Professional } from "@/modules/professionals/domain/entities/Professional.entity";
import { ProfessionalResponseDTO, toProfessionalResponse } from "./ProfessionalResponse.dto";

export interface ListProfessionalsInput {
  clinicId: string;
  search?: string;
  specialty?: string;
  active?: boolean;
}

export type ListProfessionalsOutput = ProfessionalResponseDTO[];

export function toListProfessionalsResponse(professionals: Professional[]): ListProfessionalsOutput {
  return professionals.map(toProfessionalResponse);
}

import { ProfessionalAvailability, AvailabilityDay } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";

export interface ProfessionalAvailabilityResponseDTO {
  id: string;
  professionalId: string;
  slotMinutes: number;
  days: AvailabilityDay[];
}

export const toProfessionalAvailabilityResponse = (availability: ProfessionalAvailability): ProfessionalAvailabilityResponseDTO => ({
  id: availability.getId,
  professionalId: availability.getProfessionalId,
  slotMinutes: availability.getSlotMinutes,
  days: availability.getDays,
});

export interface GetAvailabilityInput {
  professionalId: string;
  unitId: string;
}

export interface UpdateAvailabilityInput {
  professionalId: string;
  unitId: string;
  clinicId: string;
  slotMinutes: number;
  days: AvailabilityDay[];
  confirmForce?: boolean;
}

import { AvailabilityDay } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";

export class UpdateAvailabilityRequestDto {
  slotMinutes!: number;
  days!: AvailabilityDay[];
  confirmForce?: boolean;
}

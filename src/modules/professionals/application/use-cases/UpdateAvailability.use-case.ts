import { BadRequestException } from "@nestjs/common";

import { ProfessionalAvailability } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";
import { IProfessionalAvailabilityRepository } from "@/modules/professionals/domain/repositories/ProfessionalAvailabilityRepository.interface";
import { IProfessionalRepository } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

import { ProfessionalAvailabilityResponseDTO, toProfessionalAvailabilityResponse, UpdateAvailabilityInput } from "../dtos/ProfessionalAvailability.dto";

export const UPDATE_AVAILABILITY_USE_CASE = Symbol("UPDATE_AVAILABILITY_USE_CASE");

export class UpdateAvailabilityUseCase implements IUseCase<UpdateAvailabilityInput, ProfessionalAvailabilityResponseDTO> {
  constructor(
    private readonly repository: IProfessionalAvailabilityRepository,
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(input: UpdateAvailabilityInput): Promise<ProfessionalAvailabilityResponseDTO> {
    this.validateAvailabilityLogic(input.days);

    const futureAppointmentsCount = await this.professionalRepository.countFutureAppointments(input.professionalId);
    if (futureAppointmentsCount > 0 && !input.confirmForce) {
      throw new BadRequestException({ code: "FUTURE_APPOINTMENTS_EXIST", message: "Existem agendamentos futuros que podem ser afetados pela alteração da disponibilidade." });
    }

    let availability = await this.repository.findByProfessionalId(input.professionalId, input.unitId);

    if (availability) {
      availability = ProfessionalAvailability.restore({
        id: availability.getId,
        professionalId: input.professionalId,
        slotMinutes: input.slotMinutes,
        days: input.days,
        clinicId: input.clinicId,
        unitId: input.unitId,
      });
    } else {
      availability = ProfessionalAvailability.create({ professionalId: input.professionalId, slotMinutes: input.slotMinutes, days: input.days, clinicId: input.clinicId, unitId: input.unitId });
    }

    await this.repository.save(availability);

    return toProfessionalAvailabilityResponse(availability);
  }

  private validateAvailabilityLogic(days: UpdateAvailabilityInput["days"]) {
    for (const day of days) {
      for (let i = 0; i < day.intervals.length; i++) {
        const current = day.intervals[i];

        if (current.start >= current.end) {
          throw new BadRequestException("O horário de início deve ser anterior ao horário de fim.");
        }

        for (let j = i + 1; j < day.intervals.length; j++) {
          const next = day.intervals[j];
          if (current.start < next.end && current.end > next.start) {
            throw new BadRequestException("Existem intervalos sobrepostos no mesmo dia.");
          }
        }
      }
    }
  }
}

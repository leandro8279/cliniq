import { IProfessionalAvailabilityRepository } from "@/modules/professionals/domain/repositories/ProfessionalAvailabilityRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

import { GetAvailabilityInput, ProfessionalAvailabilityResponseDTO, toProfessionalAvailabilityResponse } from "../dtos/ProfessionalAvailability.dto";

export const GET_AVAILABILITY_USE_CASE = Symbol("GET_AVAILABILITY_USE_CASE");

export class GetAvailabilityUseCase implements IUseCase<GetAvailabilityInput, ProfessionalAvailabilityResponseDTO | null> {
  constructor(private readonly repository: IProfessionalAvailabilityRepository) {}

  async execute(input: GetAvailabilityInput): Promise<ProfessionalAvailabilityResponseDTO | null> {
    const availability = await this.repository.findByProfessionalId(input.professionalId, input.unitId);

    if (!availability) {
      return null;
    }

    return toProfessionalAvailabilityResponse(availability);
  }
}

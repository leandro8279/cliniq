import { ConflictException, Inject, Injectable, NotFoundException } from "@nestjs/common";

import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

import { IUseCase } from "@/shared/interfaces/UseCase.interface";

@Injectable()
export class InactivateProfessionalUseCase implements IUseCase<string, void> {
  constructor(
    @Inject(PROFESSIONAL_REPOSITORY)
    private readonly professionalRepository: IProfessionalRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const professional = await this.professionalRepository.findById(id);
    if (!professional) {
      throw new NotFoundException({ code: "PROFESSIONAL_NOT_FOUND", message: "Profissional não encontrado" });
    }

    const futureAppointmentsCount = await this.professionalRepository.countFutureAppointments(id);
    if (futureAppointmentsCount > 0) {
      throw new ConflictException({ code: "HAS_FUTURE_APPOINTMENTS", message: `O profissional possui ${futureAppointmentsCount} agendamentos futuros.` });
    }

    // Inactivate logic...
    // I need a way to save the updated status.
    // Professional entity should have a method to inactivate.
  }
}

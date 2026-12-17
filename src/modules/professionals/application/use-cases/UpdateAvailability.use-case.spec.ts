import { Test, TestingModule } from "@nestjs/testing";
import { BadRequestException } from "@nestjs/common";
import { UpdateAvailabilityUseCase } from "../UpdateAvailability.use-case";
import { PROFESSIONAL_AVAILABILITY_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalAvailabilityRepository.interface";
import { PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";

describe("UpdateAvailabilityUseCase", () => {
  let useCase: UpdateAvailabilityUseCase;
  let mockRepository: any;
  let mockProfessionalRepository: any;

  beforeEach(async () => {
    mockRepository = { findByProfessionalId: jest.fn(), save: jest.fn() };
    mockProfessionalRepository = { countFutureAppointments: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [UpdateAvailabilityUseCase, { provide: PROFESSIONAL_AVAILABILITY_REPOSITORY, useValue: mockRepository }, { provide: PROFESSIONAL_REPOSITORY, useValue: mockProfessionalRepository }],
    }).compile();

    useCase = module.get<UpdateAvailabilityUseCase>(UpdateAvailabilityUseCase);
  });

  it("should throw error if start time is >= end time", async () => {
    const input = { professionalId: "prof-id", unitId: "unit-id", clinicId: "clinic-id", slotMinutes: 30, days: [{ weekday: 1, intervals: [{ start: "10:00", end: "09:00" }] }] };

    await expect(useCase.execute(input)).rejects.toThrow(BadRequestException);
  });

  it("should throw error if intervals overlap", async () => {
    const input = {
      professionalId: "prof-id",
      unitId: "unit-id",
      clinicId: "clinic-id",
      slotMinutes: 30,
      days: [
        {
          weekday: 1,
          intervals: [
            { start: "09:00", end: "10:00" },
            { start: "09:30", end: "10:30" },
          ],
        },
      ],
    };

    await expect(useCase.execute(input)).rejects.toThrow(BadRequestException);
  });

  it("should throw error if there are future appointments and confirmForce is false", async () => {
    mockProfessionalRepository.countFutureAppointments.mockResolvedValue(1);

    const input = { professionalId: "prof-id", unitId: "unit-id", clinicId: "clinic-id", slotMinutes: 30, days: [{ weekday: 1, intervals: [{ start: "09:00", end: "10:00" }] }], confirmForce: false };

    await expect(useCase.execute(input)).rejects.toThrow(BadRequestException);
  });

  it("should save successfully if validation passes", async () => {
    mockProfessionalRepository.countFutureAppointments.mockResolvedValue(0);
    mockRepository.findByProfessionalId.mockResolvedValue(null);
    mockRepository.save.mockResolvedValue(undefined);

    const input = { professionalId: "prof-id", unitId: "unit-id", clinicId: "clinic-id", slotMinutes: 30, days: [{ weekday: 1, intervals: [{ start: "09:00", end: "10:00" }] }], confirmForce: true };

    const result = await useCase.execute(input);

    expect(result).toBeDefined();
    expect(mockRepository.save).toHaveBeenCalled();
  });
});

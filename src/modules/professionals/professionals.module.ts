import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { CREATE_PROFESSIONAL_USE_CASE, CreateProfessionalUseCase } from "@/modules/professionals/application/use-cases/CreateProfessional.use-case";
import { INACTIVATE_PROFESSIONAL_USE_CASE, InactivateProfessionalUseCase } from "@/modules/professionals/application/use-cases/InactivateProfessional.use-case";
import { LIST_PROFESSIONAL_USE_CASE, ListProfessionalsUseCase } from "@/modules/professionals/application/use-cases/ListProfessionals.use-case";
import { UPDATE_PROFESSIONAL_USE_CASE, UpdateProfessionalUseCase } from "@/modules/professionals/application/use-cases/UpdateProfessional.use-case";
import { GET_AVAILABILITY_USE_CASE, GetAvailabilityUseCase } from "@/modules/professionals/application/use-cases/GetAvailability.use-case";
import { UPDATE_AVAILABILITY_USE_CASE, UpdateAvailabilityUseCase } from "@/modules/professionals/application/use-cases/UpdateAvailability.use-case";
import { IProfessionalRepository, PROFESSIONAL_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalRepository.interface";
import { IProfessionalAvailabilityRepository, PROFESSIONAL_AVAILABILITY_REPOSITORY } from "@/modules/professionals/domain/repositories/ProfessionalAvailabilityRepository.interface";
import { ProfessionalEntity } from "@/modules/professionals/infra/entities/Professional.entity";
import { ProfessionalServiceEntity } from "@/modules/professionals/infra/entities/ProfessionalService.entity";
import { ProfessionalAvailabilityEntity } from "@/modules/professionals/infra/entities/ProfessionalAvailability.entity";
import { TypeOrmProfessionalRepository } from "@/modules/professionals/infra/repositories/TypeOrmProfessional.repository";
import { TypeOrmProfessionalAvailabilityRepository } from "@/modules/professionals/infra/repositories/TypeOrmProfessionalAvailability.repository";
import { ProfessionalsController } from "@/modules/professionals/presentation/controllers/Professionals.controller";

import { TokenProviderModule } from "@/shared/providers/Token/TokenProvider.module";

import { DataSource } from "typeorm";

@Module({
  imports: [TokenProviderModule, TypeOrmModule.forFeature([ProfessionalEntity, ProfessionalServiceEntity, ProfessionalAvailabilityEntity])],
  controllers: [ProfessionalsController],
  providers: [
    {
      provide: LIST_PROFESSIONAL_USE_CASE,
      useFactory: (professionalRepository: IProfessionalRepository) => {
        return new ListProfessionalsUseCase(professionalRepository);
      },
      inject: [PROFESSIONAL_REPOSITORY],
    },
    {
      provide: CREATE_PROFESSIONAL_USE_CASE,
      useFactory: (professionalRepository: IProfessionalRepository) => {
        return new CreateProfessionalUseCase(professionalRepository);
      },
      inject: [PROFESSIONAL_REPOSITORY],
    },
    {
      provide: UPDATE_PROFESSIONAL_USE_CASE,
      useFactory: (professionalRepository: IProfessionalRepository) => {
        return new UpdateProfessionalUseCase(professionalRepository);
      },
      inject: [PROFESSIONAL_REPOSITORY],
    },
    {
      provide: INACTIVATE_PROFESSIONAL_USE_CASE,
      useFactory: (professionalRepository: IProfessionalRepository) => {
        return new InactivateProfessionalUseCase(professionalRepository);
      },
      inject: [PROFESSIONAL_REPOSITORY],
    },
    {
      provide: GET_AVAILABILITY_USE_CASE,
      useFactory: (repository: IProfessionalAvailabilityRepository) => {
        return new GetAvailabilityUseCase(repository);
      },
      inject: [PROFESSIONAL_AVAILABILITY_REPOSITORY],
    },
    {
      provide: UPDATE_AVAILABILITY_USE_CASE,
      useFactory: (repo: IProfessionalAvailabilityRepository, profRepo: IProfessionalRepository) => {
        return new UpdateAvailabilityUseCase(repo, profRepo);
      },
      inject: [PROFESSIONAL_AVAILABILITY_REPOSITORY, PROFESSIONAL_REPOSITORY],
    },

    {
      inject: [DataSource],
      provide: PROFESSIONAL_REPOSITORY,
      useFactory: (dataSource: DataSource) => {
        return new TypeOrmProfessionalRepository(dataSource);
      },
    },
    {
      inject: [DataSource],
      provide: PROFESSIONAL_AVAILABILITY_REPOSITORY,
      useFactory: (dataSource: DataSource) => {
        return new TypeOrmProfessionalAvailabilityRepository(dataSource);
      },
    },
  ],
  exports: [PROFESSIONAL_REPOSITORY, PROFESSIONAL_AVAILABILITY_REPOSITORY],
})
export class ProfessionalsModule {}

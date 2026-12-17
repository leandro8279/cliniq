import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { TokenProviderModule } from "@/shared/providers/Token/TokenProvider.module";

import { CreateProfessionalUseCase } from "./application/use-cases/CreateProfessional.use-case";
import { InactivateProfessionalUseCase } from "./application/use-cases/InactivateProfessional.use-case";
import { ListProfessionalsUseCase } from "./application/use-cases/ListProfessionals.use-case";
import { UpdateProfessionalUseCase } from "./application/use-cases/UpdateProfessional.use-case";
import { PROFESSIONAL_REPOSITORY } from "./domain/repositories/ProfessionalRepository.interface";
import { ProfessionalEntity } from "./infra/entities/Professional.entity";
import { ProfessionalServiceEntity } from "./infra/entities/ProfessionalService.entity";
import { TypeOrmProfessionalRepository } from "./infra/repositories/TypeOrmProfessional.repository";
import { ProfessionalsController } from "./presentation/controllers/Professionals.controller";

@Module({
  imports: [TokenProviderModule, TypeOrmModule.forFeature([ProfessionalEntity, ProfessionalServiceEntity])],
  controllers: [ProfessionalsController],
  providers: [
    ListProfessionalsUseCase,
    CreateProfessionalUseCase,
    UpdateProfessionalUseCase,
    InactivateProfessionalUseCase,
    { provide: PROFESSIONAL_REPOSITORY, useClass: TypeOrmProfessionalRepository },
  ],
  exports: [PROFESSIONAL_REPOSITORY],
})
export class ProfessionalsModule {}

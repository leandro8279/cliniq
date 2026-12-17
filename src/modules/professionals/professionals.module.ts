import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ProfessionalEntity } from "./infra/entities/Professional.entity";
import { TypeOrmProfessionalRepository } from "./infra/repositories/TypeOrmProfessional.repository";
import { PROFESSIONAL_REPOSITORY } from "./domain/repositories/ProfessionalRepository.interface";
import { ListProfessionalsUseCase } from "./application/use-cases/ListProfessionals.use-case";
import { CreateProfessionalUseCase } from "./application/use-cases/CreateProfessional.use-case";
import { InactivateProfessionalUseCase } from "./application/use-cases/InactivateProfessional.use-case";
import { ProfessionalsController } from "./presentation/controllers/Professionals.controller";

@Module({
  imports: [TypeOrmModule.forFeature([ProfessionalEntity])],
  controllers: [ProfessionalsController],
  providers: [ListProfessionalsUseCase, CreateProfessionalUseCase, InactivateProfessionalUseCase, { provide: PROFESSIONAL_REPOSITORY, useClass: TypeOrmProfessionalRepository }],
  exports: [PROFESSIONAL_REPOSITORY],
})
export class ProfessionalsModule {}

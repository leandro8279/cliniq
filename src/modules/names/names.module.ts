import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { CREATE_NAME_USE_CASE, CreateNameUseCase } from "@/modules/names/application/use-cases/CreateName.use-case";
import { INameRepository, NAME_REPOSITORY } from "@/modules/names/domain/repositories/NameRepository.interface";
import { NameEntity } from "@/modules/names/infra/entities/Name.entity";
import { TypeOrmNameRepository } from "@/modules/names/infra/repositories/TypeOrmName.repository";
import { NameController } from "@/modules/names/presentation/controllers/Name.controller";

import { TokenProviderModule } from "@/shared/providers/Token/TokenProvider.module";

import { DataSource } from "typeorm";

@Module({
  imports: [TypeOrmModule.forFeature([NameEntity]), TokenProviderModule],
  controllers: [NameController],
  providers: [
    { provide: NAME_REPOSITORY, useFactory: (dataSource: DataSource) => new TypeOrmNameRepository(dataSource), inject: [DataSource] },
    { provide: CREATE_NAME_USE_CASE, useFactory: (repo: INameRepository) => new CreateNameUseCase(repo), inject: [NAME_REPOSITORY] },
  ],
})
export class NamesModule {}

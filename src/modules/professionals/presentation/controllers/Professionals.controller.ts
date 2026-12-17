import { Body, Controller, Get, HttpCode, HttpStatus, Inject, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { CreateProfessionalInput, CreateProfessionalOutput } from "@/modules/professionals/application/dtos/CreateProfessional.dto";
import { ListProfessionalsInput, ListProfessionalsOutput } from "@/modules/professionals/application/dtos/ListProfessionals.dto";
import { GetAvailabilityInput, ProfessionalAvailabilityResponseDTO, UpdateAvailabilityInput } from "@/modules/professionals/application/dtos/ProfessionalAvailability.dto";
import { ProfessionalResponseDTO } from "@/modules/professionals/application/dtos/ProfessionalResponse.dto";
import { UpdateProfessionalInput, UpdateProfessionalOutput } from "@/modules/professionals/application/dtos/UpdateProfessional.dto";
import { CREATE_PROFESSIONAL_USE_CASE } from "@/modules/professionals/application/use-cases/CreateProfessional.use-case";
import { GET_AVAILABILITY_USE_CASE } from "@/modules/professionals/application/use-cases/GetAvailability.use-case";
import { LIST_PROFESSIONAL_USE_CASE } from "@/modules/professionals/application/use-cases/ListProfessionals.use-case";
import { UPDATE_AVAILABILITY_USE_CASE } from "@/modules/professionals/application/use-cases/UpdateAvailability.use-case";
import { UPDATE_PROFESSIONAL_USE_CASE } from "@/modules/professionals/application/use-cases/UpdateProfessional.use-case";
import { CreateProfessionalRequestDto } from "@/modules/professionals/presentation/dtos/CreateProfessionalRequest.dto";
import { UpdateAvailabilityRequestDto } from "@/modules/professionals/presentation/dtos/UpdateAvailabilityRequest.dto";
import { UpdateProfessionalRequestDto } from "@/modules/professionals/presentation/dtos/UpdateProfessionalRequest.dto";

import { AuthGuard } from "@/shared/auth/auth.guard";
import { CurrentTenant } from "@/shared/auth/current-tenant.decorator";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { Tenant } from "@/shared/types/Tenant.types";

@ApiTags("professionals")
@Controller("professionals")
export class ProfessionalsController {
  constructor(
    @Inject(LIST_PROFESSIONAL_USE_CASE) private readonly listProfessionalsUseCase: IUseCase<ListProfessionalsInput, ListProfessionalsOutput>,
    @Inject(CREATE_PROFESSIONAL_USE_CASE) private readonly createProfessionalUseCase: IUseCase<CreateProfessionalInput, CreateProfessionalOutput>,
    @Inject(UPDATE_PROFESSIONAL_USE_CASE) private readonly updateProfessionalUseCase: IUseCase<UpdateProfessionalInput, UpdateProfessionalOutput>,
    @Inject(GET_AVAILABILITY_USE_CASE) private readonly getAvailabilityUseCase: IUseCase<GetAvailabilityInput, ProfessionalAvailabilityResponseDTO | null>,
    @Inject(UPDATE_AVAILABILITY_USE_CASE) private readonly updateAvailabilityUseCase: IUseCase<UpdateAvailabilityInput, ProfessionalAvailabilityResponseDTO>,
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Listar profissionais" })
  @ApiResponse({ type: [ProfessionalResponseDTO] })
  async list(@CurrentTenant() tenant: Tenant, @Query("search") search?: string, @Query("specialty") specialty?: string, @Query("active") active?: string) {
    const isActive = active !== undefined ? active === "true" : undefined;
    const professionals = await this.listProfessionalsUseCase.execute({ clinicId: tenant.clinicId, search, specialty, active: isActive });
    return { data: professionals };
  }

  @Post()
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Criar novo profissional" })
  async create(@CurrentTenant() tenant: Tenant, @Body() dto: CreateProfessionalRequestDto) {
    const professional = await this.createProfessionalUseCase.execute({ ...dto, clinicId: tenant.clinicId });
    return { data: professional };
  }

  @Put(":id")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Atualizar profissional" })
  async update(@CurrentTenant() tenant: Tenant, @Param("id") id: string, @Body() dto: UpdateProfessionalRequestDto) {
    const professional = await this.updateProfessionalUseCase.execute({ id, clinicId: tenant.clinicId, ...dto });
    return { data: professional };
  }

  @Get(":id/availability")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Obter disponibilidade do profissional" })
  async getAvailability(@CurrentTenant() tenant: Tenant, @Param("id") id: string) {
    const availability = await this.getAvailabilityUseCase.execute({ professionalId: id, unitId: tenant.unitId });
    return { data: availability };
  }

  @Put(":id/availability")
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Atualizar disponibilidade do profissional" })
  async updateAvailability(@CurrentTenant() tenant: Tenant, @Param("id") id: string, @Body() dto: UpdateAvailabilityRequestDto) {
    const availability = await this.updateAvailabilityUseCase.execute({ professionalId: id, unitId: tenant.unitId, clinicId: tenant.clinicId, ...dto });
    return { data: availability };
  }
}

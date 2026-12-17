import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

import { ListProfessionalsInput, ListProfessionalsOutput } from "@/modules/professionals/application/dtos/ListProfessionals.dto";
import { UpdateProfessionalInput, UpdateProfessionalOutput } from "@/modules/professionals/application/dtos/UpdateProfessional.dto";
import { ProfessionalResponseDTO } from "@/modules/professionals/application/dtos/ProfessionalResponse.dto";
import { CreateProfessionalRequestDto } from "@/modules/professionals/presentation/dtos/CreateProfessionalRequest.dto";
import { UpdateProfessionalRequestDto } from "@/modules/professionals/presentation/dtos/UpdateProfessionalRequest.dto";
import { CreateProfessionalInput, CreateProfessionalOutput } from "@/modules/professionals/application/dtos/CreateProfessional.dto";

import { AuthGuard } from "@/shared/auth/auth.guard";
import { CurrentTenant } from "@/shared/auth/current-tenant.decorator";
import { IUseCase } from "@/shared/interfaces/UseCase.interface";
import { Tenant } from "@/shared/types/Tenant.types";

@ApiTags("professionals")
@Controller("professionals")
export class ProfessionalsController {
  constructor(
    private readonly listProfessionalsUseCase: IUseCase<ListProfessionalsInput, ListProfessionalsOutput>,
    private readonly createProfessionalUseCase: IUseCase<CreateProfessionalInput, CreateProfessionalOutput>,
    private readonly updateProfessionalUseCase: IUseCase<UpdateProfessionalInput, UpdateProfessionalOutput>,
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
}

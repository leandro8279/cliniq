import { Body, Controller, Get, HttpCode, HttpStatus, Post, Query, UseGuards } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { AuthGuard } from "@/shared/auth/auth.guard";
import { ListProfessionalsUseCase } from "../application/use-cases/ListProfessionals.use-case";
import { CreateProfessionalUseCase } from "../application/use-cases/CreateProfessional.use-case";
import { CreateProfessionalRequestDto } from "../dtos/CreateProfessionalRequest.dto";
import { CurrentTenant } from "@/shared/auth/current-tenant.decorator";
import { ITenant } from "@/shared/types/Tenant.types";

@ApiTags("professionals")
@Controller("professionals")
export class ProfessionalsController {
  constructor(
    private readonly listProfessionalsUseCase: ListProfessionalsUseCase,
    private readonly createProfessionalUseCase: CreateProfessionalUseCase,
  ) {}

  @Get()
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: "Listar profissionais" })
  async list(@CurrentTenant() tenant: ITenant, @Query("search") search?: string, @Query("specialty") specialty?: string, @Query("active") active?: string) {
    const isActive = active !== undefined ? active === "true" : undefined;
    const professionals = await this.listProfessionalsUseCase.execute({ clinicId: tenant.clinicId, search, specialty, active: isActive });
    return { data: professionals };
  }

  @Post()
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: "Criar novo profissional" })
  async create(@CurrentTenant() tenant: ITenant, @Body() dto: CreateProfessionalRequestDto) {
    const professional = await this.createProfessionalUseCase.execute({ ...dto, clinicId: tenant.clinicId });
    return { data: professional };
  }
}

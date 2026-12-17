import { Body, Controller, Inject, Post, UseGuards } from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiForbiddenResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
  getSchemaPath,
} from "@nestjs/swagger";

import { CreateNameDTO } from "@/modules/names/application/dtos/CreateName.dto";
import { NameResponseDTO } from "@/modules/names/application/dtos/NameResponse.dto";
import { CREATE_NAME_USE_CASE } from "@/modules/names/application/use-cases/CreateName.use-case";
import { CreateNameRequestDto } from "@/modules/names/presentation/dtos/CreateNameRequest.dto";
import { NameResponseDoc } from "@/modules/names/presentation/dtos/NameResponse.doc";

import { AuthGuard } from "@/shared/auth/auth.guard";
import { CurrentTenant } from "@/shared/auth/current-tenant.decorator";
import { Roles } from "@/shared/auth/roles.decorator";
import { RolesGuard } from "@/shared/auth/roles.guard";
import type { IUseCase } from "@/shared/interfaces/UseCase.interface";
import type { Tenant } from "@/shared/types/Tenant.types";

@ApiTags("names")
@ApiExtraModels(NameResponseDoc)
@ApiCookieAuth("access_token")
@UseGuards(AuthGuard, RolesGuard)
@Controller("names")
export class NameController {
  constructor(
    @Inject(CREATE_NAME_USE_CASE)
    private readonly createNameUseCase: IUseCase<CreateNameDTO, NameResponseDTO>,
  ) {}

  @Post()
  @Roles("admin", "recepcao")
  @ApiOperation({ summary: "Cria um registro" })
  @ApiCreatedResponse({ schema: { type: "object", required: ["data"], properties: { data: { $ref: getSchemaPath(NameResponseDoc) } } } })
  @ApiUnauthorizedResponse({ description: "Não autenticado" })
  @ApiForbiddenResponse({ description: "Sem permissão para esta ação" })
  @ApiBadRequestResponse({ description: "Dados inválidos" })
  @ApiConflictResponse({ description: "Nome já cadastrado" })
  create(@CurrentTenant() tenant: Tenant, @Body() body: CreateNameRequestDto): Promise<NameResponseDTO> {
    return this.createNameUseCase.execute({ ...body, ...tenant });
  }
}

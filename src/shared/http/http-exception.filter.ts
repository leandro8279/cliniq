import { Catch, HttpException, HttpStatus, Logger, type ArgumentsHost, type ExceptionFilter } from "@nestjs/common";

import type { Response } from "express";
import { QueryFailedError } from "typeorm";

interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const { status, error } = this.normalize(exception);
    if (status >= 500) this.logger.error(exception);
    host.switchToHttp().getResponse<Response>().status(status).json({ error });
  }

  private normalize(exception: unknown): { status: number; error: ApiError } {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      const code = typeof body === "object" && "code" in body && typeof body.code === "string" ? body.code : (HttpStatus[status] ?? "ERROR");
      const details = typeof body === "object" && "details" in body ? body.details : undefined;
      return { status, error: { code, message: exception.message, details } };
    }

    // Corrida entre a checagem do use case e o insert: a constraint única é a garantia final.
    if (exception instanceof QueryFailedError && "code" in exception.driverError && exception.driverError.code === "23505") {
      return { status: 409, error: { code: "CONFLICT", message: "Registro já existe" } };
    }

    // Erros do body-parser (ex.: 413) chegam com statusCode, fora do HttpException.
    if (exception instanceof Error && "statusCode" in exception && typeof exception.statusCode === "number" && exception.statusCode < 500) {
      return { status: exception.statusCode, error: { code: HttpStatus[exception.statusCode] ?? "ERROR", message: exception.message } };
    }

    return { status: 500, error: { code: "INTERNAL_ERROR", message: "Erro interno" } };
  }
}

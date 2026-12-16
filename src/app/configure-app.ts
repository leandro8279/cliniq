import { ValidationPipe, type INestApplication } from "@nestjs/common";

import cookieParser from "cookie-parser";

import { HttpExceptionFilter } from "@/shared/http/http-exception.filter";
import { ResponseInterceptor } from "@/shared/http/response.interceptor";
import { validationExceptionFactory } from "@/shared/http/validation-exception.factory";

// Usado pelo main.ts e pelos testes e2e, para os dois terem o mesmo contrato HTTP.
export function configureApp(app: INestApplication): void {
  app.setGlobalPrefix("api/v1");
  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, exceptionFactory: validationExceptionFactory }));
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());
}

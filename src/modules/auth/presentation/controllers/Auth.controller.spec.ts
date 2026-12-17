import { beforeEach, describe, expect, it } from "vitest";
import { Test, TestingModule } from "@nestjs/testing";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import { ForgotPasswordUseCase } from "../../application/use-cases/ForgotPassword.use-case";
import { GetUnitsUseCase } from "../../application/use-cases/GetUnits.use-case";
import { LoginUseCase } from "../../application/use-cases/Login.use-case";
import { ResetPasswordUseCase } from "../../application/use-cases/ResetPassword.use-case";
import { SetActiveUnitUseCase } from "../../application/use-cases/SetActiveUnit.use-case";
import { AuthController } from "./Auth.controller";
import { AuthGuard } from "@/shared/auth/auth.guard";

describe("AuthController", () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: LoginUseCase, useValue: { execute: () => Promise.resolve({ accessToken: 'a', refreshToken: 'r', user: {} }) } },
        { provide: ForgotPasswordUseCase, useValue: { execute: () => Promise.resolve() } },
        { provide: ResetPasswordUseCase, useValue: { execute: () => Promise.resolve({ message: 'a' }) } },
        { provide: GetUnitsUseCase, useValue: { execute: () => Promise.resolve({ units: [] }) } },
        { provide: SetActiveUnitUseCase, useValue: { execute: () => Promise.resolve({ accessToken: 'a' }) } },
        { provide: USER_REPOSITORY, useValue: {} },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AuthController>(AuthController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});

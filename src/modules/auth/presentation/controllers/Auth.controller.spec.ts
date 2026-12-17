import { beforeEach, describe, expect, it, vi } from "vitest";

// Mock express before importing the controller
vi.mock("express", () => ({ Request: class {}, Response: class {} }));

import { Test, TestingModule } from "@nestjs/testing";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import { FORGOT_PASSWORD_USE_CASE } from "@/modules/auth/application/use-cases/ForgotPassword.use-case";
import { GET_UNIT_USE_CASE } from "@/modules/auth/application/use-cases/GetUnits.use-case";
import { LOGIN_USE_CASE } from "@/modules/auth/application/use-cases/Login.use-case";
import { RESET_PASSWORD_USE_CASE } from "@/modules/auth/application/use-cases/ResetPassword.use-case";
import { SET_ACTIVE_UNIT_USE_CASE } from "@/modules/auth/application/use-cases/SetActiveUnit.use-case";
import { AuthController } from "./Auth.controller";
import { AuthGuard } from "@/shared/auth/auth.guard";

describe("AuthController", () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: LOGIN_USE_CASE, useValue: { execute: () => Promise.resolve({ accessToken: "a", refreshToken: "r", user: {} }) } },
        { provide: FORGOT_PASSWORD_USE_CASE, useValue: { execute: () => Promise.resolve() } },
        { provide: RESET_PASSWORD_USE_CASE, useValue: { execute: () => Promise.resolve({ message: "a" }) } },
        { provide: GET_UNIT_USE_CASE, useValue: { execute: () => Promise.resolve({ units: [] }) } },
        { provide: SET_ACTIVE_UNIT_USE_CASE, useValue: { execute: () => Promise.resolve({ accessToken: "a" }) } },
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

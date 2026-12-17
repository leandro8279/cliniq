import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "@/modules/users/infra/entities/User.entity";
import { PasswordResetTokenEntity } from "./infra/entities/PasswordResetToken.entity";
import { TypeOrmUserRepository } from "@/modules/users/infra/repositories/TypeOrmUser.repository";
import { TypeOrmPasswordResetRepository } from "./infra/repositories/TypeOrmPasswordReset.repository";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import { PASSWORD_RESET_REPOSITORY } from "./domain/repositories/PasswordResetRepository.interface";
import { TOKEN_PROVIDER } from "@/shared/providers/Token/TokenProvider.interface";
import { JwtTokenProvider } from "@/shared/providers/Token/JwtTokenProvider";
import { HASH_PROVIDER } from "@/shared/providers/Hash/HashProvider.interface";
import { BCryptHashProvider } from "@/shared/providers/Hash/BCryptHashProvider";
import { EMAIL_PROVIDER } from "@/shared/providers/Email/EmailProvider.interface";
import { LoginUseCase } from "./application/use-cases/Login.use-case";
import { ForgotPasswordUseCase } from "./application/use-cases/ForgotPassword.use-case";
import { ResetPasswordUseCase } from "./application/use-cases/ResetPassword.use-case";
import { GetUnitsUseCase } from "./application/use-cases/GetUnits.use-case";
import { SetActiveUnitUseCase } from "./application/use-cases/SetActiveUnit.use-case";
import { AuthController } from "./presentation/controllers/Auth.controller";

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, PasswordResetTokenEntity])],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    ForgotPasswordUseCase,
    ResetPasswordUseCase,
    GetUnitsUseCase,
    SetActiveUnitUseCase,
    { provide: USER_REPOSITORY, useClass: TypeOrmUserRepository },
    { provide: PASSWORD_RESET_REPOSITORY, useClass: TypeOrmPasswordResetRepository },
    { provide: TOKEN_PROVIDER, useFactory: () => new JwtTokenProvider(process.env.JWT_SECRET || "super-secret-key-cliniq") },
    { provide: HASH_PROVIDER, useClass: BCryptHashProvider },
    { provide: EMAIL_PROVIDER, useValue: { send: async () => {} } }, // Mock for now
  ],
  exports: [USER_REPOSITORY],
})
export class AuthModule {}

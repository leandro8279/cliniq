import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { FORGOT_PASSWORD_USE_CASE, ForgotPasswordUseCase } from "@/modules/auth/application/use-cases/ForgotPassword.use-case";
import { GET_UNIT_USE_CASE, GetUnitsUseCase } from "@/modules/auth/application/use-cases/GetUnits.use-case";
import { LOGIN_USE_CASE, LoginUseCase } from "@/modules/auth/application/use-cases/Login.use-case";
import { RESET_PASSWORD_USE_CASE, ResetPasswordUseCase } from "@/modules/auth/application/use-cases/ResetPassword.use-case";
import { SET_ACTIVE_UNIT_USE_CASE, SetActiveUnitUseCase } from "@/modules/auth/application/use-cases/SetActiveUnit.use-case";
import { IPasswordResetRepository, PASSWORD_RESET_REPOSITORY } from "@/modules/auth/domain/repositories/PasswordResetRepository.interface";
import { PasswordResetTokenEntity } from "@/modules/auth/infra/entities/PasswordResetToken.entity";
import { TypeOrmPasswordResetRepository } from "@/modules/auth/infra/repositories/TypeOrmPasswordReset.repository";
import { AuthController } from "@/modules/auth/presentation/controllers/Auth.controller";
import { IUserRepository, USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import { UserEntity } from "@/modules/users/infra/entities/User.entity";
import { TypeOrmUserRepository } from "@/modules/users/infra/repositories/TypeOrmUser.repository";

import { IEmailProvider } from "@/shared/providers/Email/EmailProvider.interface";
import { IHashProvider } from "@/shared/providers/Hash/HashProvider.interface";
import { HashProviderModule } from "@/shared/providers/Hash/HashProvider.module";
import { ITokenProvider } from "@/shared/providers/Token/TokenProvider.interface";
import { TokenProviderModule } from "@/shared/providers/Token/TokenProvider.module";

import { DataSource } from "typeorm";

@Module({
  imports: [TokenProviderModule, HashProviderModule, TypeOrmModule.forFeature([UserEntity, PasswordResetTokenEntity])],
  controllers: [AuthController],
  providers: [
    {
      provide: LOGIN_USE_CASE,
      useFactory: (userRepository: IUserRepository, tokenProvider: ITokenProvider, hashProvider: IHashProvider) => {
        return new LoginUseCase(userRepository, tokenProvider, hashProvider);
      },
    },
    {
      provide: FORGOT_PASSWORD_USE_CASE,
      useFactory: (userRepository: IUserRepository, passwordResetRepository: IPasswordResetRepository, emailProvider: IEmailProvider) => {
        return new ForgotPasswordUseCase(userRepository, passwordResetRepository, emailProvider);
      },
    },
    {
      provide: RESET_PASSWORD_USE_CASE,
      useFactory: (userRepository: IUserRepository, passwordResetRepository: IPasswordResetRepository, hashProvider: IHashProvider) => {
        return new ResetPasswordUseCase(userRepository, passwordResetRepository, hashProvider);
      },
    },
    {
      provide: GET_UNIT_USE_CASE,
      useFactory: (userRepository: IUserRepository) => {
        return new GetUnitsUseCase(userRepository);
      },
    },
    {
      provide: SET_ACTIVE_UNIT_USE_CASE,
      useFactory: (userRepository: IUserRepository, tokenProvider: ITokenProvider) => {
        return new SetActiveUnitUseCase(userRepository, tokenProvider);
      },
    },
    {
      inject: [DataSource],
      provide: USER_REPOSITORY,
      useFactory: (dataSource: DataSource) => {
        return new TypeOrmUserRepository(dataSource);
      },
    },
    {
      inject: [DataSource],
      provide: PASSWORD_RESET_REPOSITORY,
      useFactory: (dataSource: DataSource) => {
        return new TypeOrmPasswordResetRepository(dataSource);
      },
    },
  ],
  exports: [USER_REPOSITORY],
})
export class AuthModule {}

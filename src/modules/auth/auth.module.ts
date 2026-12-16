import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "@/modules/users/infra/entities/User.entity";
import { TypeOrmUserRepository } from "@/modules/users/infra/repositories/TypeOrmUser.repository";
import { USER_REPOSITORY } from "@/modules/users/domain/repositories/UserRepository.interface";
import { TOKEN_PROVIDER } from "@/shared/providers/Token/TokenProvider.interface";
import { JwtTokenProvider } from "@/shared/providers/Token/JwtTokenProvider";
import { HASH_PROVIDER } from "@/shared/providers/Hash/HashProvider.interface";
import { BCryptHashProvider } from "@/shared/providers/Hash/BCryptHashProvider";
import { LoginUseCase } from "./application/use-cases/Login.use-case";
import { AuthController } from "./presentation/controllers/Auth.controller";

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    { provide: USER_REPOSITORY, useClass: TypeOrmUserRepository },
    { provide: TOKEN_PROVIDER, useFactory: () => new JwtTokenProvider(process.env.JWT_SECRET || "super-secret-key-cliniq") },
    { provide: HASH_PROVIDER, useClass: BCryptHashProvider },
  ],
  exports: [USER_REPOSITORY],
})
export class AuthModule {}

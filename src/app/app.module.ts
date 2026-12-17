import { Module } from "@nestjs/common";

import { AuthModule } from "@/modules/auth/auth.module";
import { ProfessionalsModule } from "@/modules/professionals/professionals.module";

import { DatabaseModule } from "@/shared/database/database.module";

@Module({ imports: [DatabaseModule, AuthModule, ProfessionalsModule] })
export class AppModule {}

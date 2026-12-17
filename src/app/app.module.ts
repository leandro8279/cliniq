import { Module } from "@nestjs/common";

import { DatabaseModule } from "@/shared/database/database.module";
import { AuthModule } from "@/modules/auth/auth.module";
import { ProfessionalsModule } from "@/modules/professionals/professionals.module";

@Module({ imports: [DatabaseModule, AuthModule, ProfessionalsModule], controllers: [], providers: [] })
export class AppModule {}

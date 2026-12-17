import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProfessionals1797500000004 implements MigrationInterface {
  name = "AddProfessionals1797500000004";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "professionals" ("id" uuid NOT NULL, "name" character varying(150) NOT NULL, "email" character varying(150) NOT NULL, "specialties" jsonb NOT NULL DEFAULT '[]', "services" jsonb NOT NULL DEFAULT '[]', "clinicId" uuid NOT NULL, "unitId" uuid NOT NULL, "isDisabled" boolean NOT NULL DEFAULT false, "createdAt" timestamp with time zone NOT NULL DEFAULT now(), "updatedAt" timestamp with time zone NOT NULL DEFAULT now(), CONSTRAINT "UQ_professionals_email" UNIQUE ("email"), CONSTRAINT "PK_professionals_id" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "professionals"`);
  }
}

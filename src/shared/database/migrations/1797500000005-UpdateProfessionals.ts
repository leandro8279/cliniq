import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateProfessionals1797500000005 implements MigrationInterface {
  name = "UpdateProfessionals1797500000005";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "professionals" ADD "color" character varying(7)`);
    await queryRunner.query(`ALTER TABLE "professionals" ADD "council" character varying(50)`);
    await queryRunner.query(`ALTER TABLE "professionals" ADD "uf" character varying(2)`);
    await queryRunner.query(`ALTER TABLE "professionals" ADD "number" character varying(20)`);
    await queryRunner.query(
      `CREATE TABLE "professional_services" ("id" uuid NOT NULL, "professionalId" uuid NOT NULL, "serviceId" uuid NOT NULL, "durationMin" integer, "price" integer, CONSTRAINT "PK_professional_services_id" PRIMARY KEY ("id"), CONSTRAINT "FK_professional_services_professionalId" FOREIGN KEY ("professionalId") REFERENCES "professionals"("id") ON DELETE CASCADE)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "professional_services"`);
    await queryRunner.query(`ALTER TABLE "professionals" DROP COLUMN "number"`);
    await queryRunner.query(`ALTER TABLE "professionals" DROP COLUMN "uf"`);
    await queryRunner.query(`ALTER TABLE "professionals" DROP COLUMN "council"`);
    await queryRunner.query(`ALTER TABLE "professionals" DROP COLUMN "color"`);
  }
}

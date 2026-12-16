import { MigrationInterface, QueryRunner } from "typeorm";

export class InitUsers1797500000001 implements MigrationInterface {
  name = "InitUsers1797500000001";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "users" ("id" uuid NOT NULL, "name" character varying(150) NOT NULL, "email" character varying(150) NOT NULL, "password" character varying(255) NOT NULL, "role" character varying(50) NOT NULL, "clinicId" uuid NOT NULL, CONSTRAINT "UQ_users_email" UNIQUE ("email"), CONSTRAINT "PK_users_id" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "users"`);
  }
}

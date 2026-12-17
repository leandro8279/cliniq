import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class AddProfessionalAvailabilities1797500000006 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "professional_availabilities",
        columns: [
          { name: "id", type: "uuid", isPrimary: true },
          { name: "professionalId", type: "uuid" },
          { name: "slotMinutes", type: "int" },
          { name: "days", type: "jsonb" },
          { name: "clinicId", type: "uuid" },
          { name: "unitId", type: "uuid" },
          { name: "createdAt", type: "timestamp with time zone", default: "now()" },
          { name: "updatedAt", type: "timestamp with time zone", default: "now()" },
        ],
        foreignKeys: [{ columnNames: ["professionalId"], referencedColumnNames: ["id"], referencedTableName: "professionals", onDelete: "CASCADE" }],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable("professional_availabilities");
  }
}

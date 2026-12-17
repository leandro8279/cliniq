import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity("professionals")
export class ProfessionalEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 150 })
  name!: string;

  @Column({ type: "varchar", length: 150, unique: true })
  email!: string;

  @Column({ type: "jsonb", default: "[]" })
  specialties!: string[];

  @Column({ type: "jsonb", default: "[]" })
  services!: string[];

  @Column({ type: "uuid" })
  clinicId!: string;

  @Column({ type: "uuid" })
  unitId!: string;

  @Column({ type: "boolean", default: false })
  isDisabled!: boolean;

  @Column({ type: "timestamp with time zone" })
  createdAt!: Date;

  @Column({ type: "timestamp with time zone" })
  updatedAt!: Date;
}

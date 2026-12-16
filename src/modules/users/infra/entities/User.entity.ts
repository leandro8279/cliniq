import { Entity, Column, PrimaryColumn } from "typeorm";

@Entity("users")
export class UserEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 150 })
  name!: string;

  @Column({ type: "varchar", length: 150, unique: true })
  email!: string;

  @Column({ type: "varchar" })
  password!: string;

  @Column({ type: "varchar", length: 50 })
  role!: string;

  @Column({ type: "uuid" })
  clinicId!: string;

  @Column({ type: "uuid" })
  unitId!: string;

  @Column({ type: "boolean", default: false })
  isDisabled!: boolean;

  @Column({ type: "jsonb", nullable: true })
  unitsJson!: string[];

  @Column({ type: "timestamp with time zone" })
  createdAt!: Date;

  @Column({ type: "timestamp with time zone" })
  updatedAt!: Date;

  @Column({ type: "integer", default: 0 })
  refreshTokenVersion!: number;
}

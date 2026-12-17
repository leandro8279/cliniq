import { Entity, Column, PrimaryColumn, OneToMany } from "typeorm";
import { ProfessionalServiceEntity } from "./ProfessionalService.entity";

@Entity("professionals")
export class ProfessionalEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 150 })
  name!: string;

  @Column({ type: "varchar", length: 150, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 7, nullable: true })
  color?: string;

  @Column({ type: "varchar", length: 50, nullable: true })
  council?: string;

  @Column({ type: "varchar", length: 2, nullable: true })
  uf?: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  number?: string;

  @Column({ type: "jsonb", default: "[]" })
  specialties!: string[];

  @Column({ type: "jsonb", default: "[]" })
  services!: string[];

  @OneToMany(() => ProfessionalServiceEntity, (service) => service.professional)
  professionalServices!: ProfessionalServiceEntity[];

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

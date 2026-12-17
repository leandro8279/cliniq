import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from "typeorm";
import { ProfessionalEntity } from "./Professional.entity";

@Entity("professional_services")
export class ProfessionalServiceEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column("uuid")
  professionalId!: string;

  @Column("uuid")
  serviceId!: string;

  @Column({ type: "int", nullable: true })
  durationMin?: number;

  @Column({ type: "int", nullable: true })
  price?: number;

  @ManyToOne(() => ProfessionalEntity, (professional) => professional.id)
  @JoinColumn({ name: "professionalId" })
  professional!: ProfessionalEntity;
}

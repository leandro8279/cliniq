import { Entity, Column, PrimaryColumn } from "typeorm";
import { AvailabilityDay } from "@/modules/professionals/domain/entities/ProfessionalAvailability.entity";

@Entity("professional_availabilities")
export class ProfessionalAvailabilityEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  professionalId!: string;

  @Column({ type: "int" })
  slotMinutes!: number;

  @Column({ type: "jsonb" })
  days!: AvailabilityDay[];

  @Column({ type: "uuid" })
  clinicId!: string;

  @Column({ type: "uuid" })
  unitId!: string;

  @Column({ type: "timestamp with time zone" })
  createdAt!: Date;

  @Column({ type: "timestamp with time zone" })
  updatedAt!: Date;
}

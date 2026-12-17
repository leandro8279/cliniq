import { randomUUID } from "node:crypto";
import type { Tenant } from "@/shared/types/Tenant.types";

export interface AvailabilityInterval {
  start: string; // HH:mm
  end: string; // HH:mm
  roomId?: string;
}

export interface AvailabilityDay {
  weekday: number; // 0-6
  intervals: AvailabilityInterval[];
}

export interface ProfessionalAvailabilityProps extends Tenant {
  id: string;
  professionalId: string;
  slotMinutes: number;
  days: AvailabilityDay[];
  createdAt: Date;
  updatedAt: Date;
}

export class ProfessionalAvailability {
  private constructor(private readonly props: ProfessionalAvailabilityProps) {}

  static create(input: Tenant & { professionalId: string; slotMinutes: number; days: AvailabilityDay[] }): ProfessionalAvailability {
    const now = new Date();
    return new ProfessionalAvailability({
      id: randomUUID(),
      clinicId: input.clinicId,
      unitId: input.unitId,
      professionalId: input.professionalId,
      slotMinutes: input.slotMinutes,
      days: input.days,
      createdAt: now,
      updatedAt: now,
    });
  }

  static restore(props: ProfessionalAvailabilityProps): ProfessionalAvailability {
    return new ProfessionalAvailability(props);
  }

  update(input: { slotMinutes?: number; days?: AvailabilityDay[] }): void {
    if (input.slotMinutes !== undefined) this.props.slotMinutes = input.slotMinutes;
    if (input.days !== undefined) this.props.days = input.days;
    this.props.updatedAt = new Date();
  }

  get id() {
    return this.props.id;
  }
  get clinicId() {
    return this.props.clinicId;
  }
  get unitId() {
    return this.props.unitId;
  }
  get professionalId() {
    return this.props.professionalId;
  }
  get slotMinutes() {
    return this.props.slotMinutes;
  }
  get days() {
    return this.props.days;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }
}

import { randomUUID } from "node:crypto";

export interface AvailabilityInterval {
  start: string; // HH:mm
  end: string; // HH:mm
  roomId?: string;
}

export interface AvailabilityDay {
  weekday: number; // 0-6
  intervals: AvailabilityInterval[];
}

export class ProfessionalAvailability {
  private readonly id: string;
  private readonly professionalId: string;
  private readonly slotMinutes: number;
  private readonly days: AvailabilityDay[];
  private readonly clinicId: string;
  private readonly unitId: string;

  constructor(props: { id: string; professionalId: string; slotMinutes: number; days: AvailabilityDay[]; clinicId: string; unitId: string }) {
    this.id = props.id;
    this.professionalId = props.professionalId;
    this.slotMinutes = props.slotMinutes;
    this.days = props.days;
    this.clinicId = props.clinicId;
    this.unitId = props.unitId;
  }

  get getId(): string {
    return this.id;
  }
  get getProfessionalId(): string {
    return this.professionalId;
  }
  get getSlotMinutes(): number {
    return this.slotMinutes;
  }
  get getDays(): AvailabilityDay[] {
    return this.days;
  }
  get getClinicId(): string {
    return this.clinicId;
  }
  get getUnitId(): string {
    return this.unitId;
  }

  static create(props: { professionalId: string; slotMinutes: number; days: AvailabilityDay[]; clinicId: string; unitId: string }): ProfessionalAvailability {
    return new ProfessionalAvailability({ id: randomUUID(), ...props });
  }

  static restore(props: { id: string; professionalId: string; slotMinutes: number; days: AvailabilityDay[]; clinicId: string; unitId: string }): ProfessionalAvailability {
    return new ProfessionalAvailability(props);
  }
}

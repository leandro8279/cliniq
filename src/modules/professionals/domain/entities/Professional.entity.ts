import { randomUUID } from "node:crypto";

export class Professional {
  private readonly id: string;
  private readonly name: string;
  private readonly email: string;
  private readonly specialties: string[];
  private readonly services: string[];
  private readonly clinicId: string;
  private readonly unitId: string;
  private readonly isDisabled: boolean;

  constructor(props: { id: string; name: string; email: string; specialties: string[]; services: string[]; clinicId: string; unitId: string; isDisabled?: boolean }) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.specialties = props.specialties;
    this.services = props.services;
    this.clinicId = props.clinicId;
    this.unitId = props.unitId;
    this.isDisabled = props.isDisabled ?? false;
  }

  get getId(): string {
    return this.id;
  }

  get getName(): string {
    return this.name;
  }

  get getEmail(): string {
    return this.email;
  }

  get getSpecialties(): string[] {
    return this.specialties;
  }

  get getServices(): string[] {
    return this.services;
  }

  get getClinicId(): string {
    return this.clinicId;
  }

  get getUnitId(): string {
    return this.unitId;
  }

  get getIsDisabled(): boolean {
    return this.isDisabled;
  }

  static create(props: { name: string; email: string; specialties: string[]; services: string[]; clinicId: string; unitId: string; isDisabled?: boolean }): Professional {
    return new Professional({ id: randomUUID(), ...props });
  }

  static restore(props: { id: string; name: string; email: string; specialties: string[]; services: string[]; clinicId: string; unitId: string; isDisabled?: boolean }): Professional {
    return new Professional(props);
  }
}

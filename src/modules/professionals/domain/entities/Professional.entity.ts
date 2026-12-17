import { randomUUID } from "node:crypto";

export interface ProfessionalService {
  serviceId: string;
  durationMin?: number;
  price?: number;
}

export class Professional {
  private readonly id: string;
  private readonly name: string;
  private readonly email: string;
  private readonly color?: string;
  private readonly council?: string;
  private readonly uf?: string;
  private readonly number?: string;
  private readonly specialties: string[];
  private readonly services: string[];
  private readonly professionalServices: ProfessionalService[];
  private readonly clinicId: string;
  private readonly unitId: string;
  private readonly isDisabled: boolean;

  constructor(props: {
    id: string;
    name: string;
    email: string;
    color?: string;
    council?: string;
    uf?: string;
    number?: string;
    specialties: string[];
    services: string[];
    professionalServices: ProfessionalService[];
    clinicId: string;
    unitId: string;
    isDisabled?: boolean;
  }) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.color = props.color;
    this.council = props.council;
    this.uf = props.uf;
    this.number = props.number;
    this.specialties = props.specialties;
    this.services = props.services;
    this.professionalServices = props.professionalServices;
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
  get getColor(): string | undefined {
    return this.color;
  }
  get getCouncil(): string | undefined {
    return this.council;
  }
  get getUf(): string | undefined {
    return this.uf;
  }
  get getNumber(): string | undefined {
    return this.number;
  }
  get getSpecialties(): string[] {
    return this.specialties;
  }
  get getServices(): string[] {
    return this.services;
  }
  get getProfessionalServices(): ProfessionalService[] {
    return this.professionalServices;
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

  static create(props: {
    name: string;
    email: string;
    color?: string;
    council?: string;
    uf?: string;
    number?: string;
    specialties: string[];
    services: string[];
    professionalServices: ProfessionalService[];
    clinicId: string;
    unitId: string;
    isDisabled?: boolean;
  }): Professional {
    return new Professional({ id: randomUUID(), ...props });
  }

  static restore(props: {
    id: string;
    name: string;
    email: string;
    color?: string;
    council?: string;
    uf?: string;
    number?: string;
    specialties: string[];
    services: string[];
    professionalServices: ProfessionalService[];
    clinicId: string;
    unitId: string;
    isDisabled?: boolean;
  }): Professional {
    return new Professional(props);
  }
}

import { randomUUID } from "node:crypto";
import type { Tenant } from "@/shared/types/Tenant.types";

export interface ProfessionalService {
  serviceId: string;
  durationMin?: number;
  price?: number;
}

export interface ProfessionalProps extends Tenant {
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
  isDisabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class Professional {
  private constructor(private readonly props: ProfessionalProps) {}

  static create(
    input: Tenant & {
      name: string;
      email: string;
      color?: string;
      council?: string;
      uf?: string;
      number?: string;
      specialties: string[];
      services: string[];
      professionalServices: ProfessionalService[];
    },
  ): Professional {
    const now = new Date();
    return new Professional({
      id: randomUUID(),
      clinicId: input.clinicId,
      unitId: input.unitId,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      color: input.color,
      council: input.council,
      uf: input.uf ? input.uf.toUpperCase() : undefined,
      number: input.number,
      specialties: input.specialties,
      services: input.services,
      professionalServices: input.professionalServices,
      isDisabled: false,
      createdAt: now,
      updatedAt: now,
    });
  }

  static restore(props: ProfessionalProps): Professional {
    return new Professional(props);
  }

  update(input: {
    name?: string;
    email?: string;
    color?: string;
    council?: string;
    uf?: string;
    number?: string;
    specialties?: string[];
    services?: string[];
    professionalServices?: ProfessionalService[];
  }): void {
    if (input.name !== undefined) this.props.name = input.name.trim();
    if (input.email !== undefined) this.props.email = input.email.trim().toLowerCase();
    if (input.color !== undefined) this.props.color = input.color;
    if (input.council !== undefined) this.props.council = input.council;
    if (input.uf !== undefined) this.props.uf = input.uf.toUpperCase();
    if (input.number !== undefined) this.props.number = input.number;
    if (input.specialties !== undefined) this.props.specialties = input.specialties;
    if (input.services !== undefined) this.props.services = input.services;
    if (input.professionalServices !== undefined) this.props.professionalServices = input.professionalServices;
    this.props.updatedAt = new Date();
  }

  activate(): void {
    this.props.isDisabled = false;
    this.props.updatedAt = new Date();
  }

  inactivate(): void {
    this.props.isDisabled = true;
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
  get name() {
    return this.props.name;
  }
  get email() {
    return this.props.email;
  }
  get color() {
    return this.props.color;
  }
  get council() {
    return this.props.council;
  }
  get uf() {
    return this.props.uf;
  }
  get number() {
    return this.props.number;
  }
  get specialties() {
    return this.props.specialties;
  }
  get services() {
    return this.props.services;
  }
  get professionalServices() {
    return this.props.professionalServices;
  }
  get isDisabled() {
    return this.props.isDisabled;
  }
  get createdAt() {
    return this.props.createdAt;
  }
  get updatedAt() {
    return this.props.updatedAt;
  }
}

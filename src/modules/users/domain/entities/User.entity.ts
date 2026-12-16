import { randomUUID } from "node:crypto";

export class User {
  private readonly id: string;
  private readonly name: string;
  private readonly email: string;
  private password: string;
  private readonly role: string;
  private readonly clinicId: string;
  private readonly unitId: string;
  private readonly isDisabled: boolean;
  private readonly units: string[];
  private refreshTokenVersion: number;

  constructor(props: {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
    clinicId: string;
    unitId: string;
    isDisabled?: boolean;
    units?: string[];
    refreshTokenVersion?: number;
  }) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.password = props.password;
    this.role = props.role;
    this.clinicId = props.clinicId;
    this.unitId = props.unitId;
    this.isDisabled = props.isDisabled ?? false;
    this.units = props.units ?? [props.unitId];
    this.refreshTokenVersion = props.refreshTokenVersion ?? 0;
  }

  changePassword(newPassword: string): void {
    this.password = newPassword;
  }

  incrementRefreshTokenVersion(): void {
    this.refreshTokenVersion += 1;
  }

  get getRefreshTokenVersion(): number {
    return this.refreshTokenVersion;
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

  get getPassword(): string {
    return this.password;
  }

  get getRole(): string {
    return this.role;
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

  get getUnits(): string[] {
    return this.units;
  }

  static create(props: { name: string; email: string; password: string; role: string; clinicId: string; unitId: string; isDisabled?: boolean; units?: string[] }): User {
    return new User({ id: randomUUID(), ...props });
  }

  static restore(props: {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
    clinicId: string;
    unitId: string;
    isDisabled?: boolean;
    units?: string[];
    refreshTokenVersion?: number;
  }): User {
    return new User(props);
  }
}

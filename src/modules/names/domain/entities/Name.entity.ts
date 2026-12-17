import { randomUUID } from "node:crypto";

import type { Tenant } from "@/shared/types/Tenant.types";

export interface NameProps extends Tenant {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export class Name {
  private constructor(private readonly props: NameProps) {}

  static create(input: Tenant & { name: string }): Name {
    const now = new Date();

    return new Name({ id: randomUUID(), clinicId: input.clinicId, unitId: input.unitId, name: input.name.trim(), createdAt: now, updatedAt: now });
  }

  static restore(props: NameProps): Name {
    return new Name(props);
  }

  update(input: { name?: string }): void {
    if (input.name !== undefined) this.props.name = input.name.trim();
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

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }
}

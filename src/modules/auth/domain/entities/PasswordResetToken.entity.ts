import { randomUUID } from "node:crypto";

export class PasswordResetToken {
  private readonly id: string;
  private readonly tokenHash: string;
  private readonly userId: string;
  private readonly expiresAt: Date;
  private readonly createdAt: Date;

  constructor(props: { id: string; tokenHash: string; userId: string; expiresAt: Date; createdAt?: Date }) {
    this.id = props.id;
    this.tokenHash = props.tokenHash;
    this.userId = props.userId;
    this.expiresAt = props.expiresAt;
    this.createdAt = props.createdAt ?? new Date();
  }

  get getId(): string {
    return this.id;
  }

  get getTokenHash(): string {
    return this.tokenHash;
  }

  get getUserId(): string {
    return this.userId;
  }

  get getExpiresAt(): Date {
    return this.expiresAt;
  }

  get getCreatedAt(): Date {
    return this.createdAt;
  }

  static create(props: { tokenHash: string; userId: string; expiresAt: Date }): PasswordResetToken {
    return new PasswordResetToken({ id: randomUUID(), ...props });
  }

  static restore(props: { id: string; tokenHash: string; userId: string; expiresAt: Date; createdAt: Date }): PasswordResetToken {
    return new PasswordResetToken(props);
  }
}

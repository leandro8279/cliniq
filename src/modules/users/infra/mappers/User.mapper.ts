import { User } from "../../domain/entities/User.entity";
import { UserEntity } from "../entities/User.entity";

export class UserMapper {
  static toDomain(raw: UserEntity): User {
    return User.restore({
      id: raw.id,
      name: raw.name,
      email: raw.email,
      password: raw.password,
      role: raw.role,
      clinicId: raw.clinicId,
      unitId: raw.unitId,
      isDisabled: raw.isDisabled,
      units: raw.unitsJson ?? [raw.unitId],
      refreshTokenVersion: raw.refreshTokenVersion,
    });
  }

  static toPersistence(user: User): UserEntity {
    const entity = new UserEntity();
    entity.id = user.getId;
    entity.name = user.getName;
    entity.email = user.getEmail;
    entity.password = user.getPassword;
    entity.role = user.getRole;
    entity.clinicId = user.getClinicId;
    entity.unitId = user.getUnitId;
    entity.isDisabled = user.getIsDisabled;
    entity.unitsJson = user.getUnits;
    entity.refreshTokenVersion = user.getRefreshTokenVersion;
    entity.createdAt = new Date();
    entity.updatedAt = new Date();
    return entity;
  }
}

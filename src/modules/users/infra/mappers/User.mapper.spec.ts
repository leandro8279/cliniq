import { User } from "@/modules/users/domain/entities/User.entity";
import { UserEntity } from "../entities/User.entity";
import { UserMapper } from "./User.mapper";
import { describe, expect, it } from "vitest";

describe("UserMapper", () => {
  it("deve mapear UserEntity para User (toDomain)", () => {
    const userEntity = new UserEntity();
    userEntity.id = "1";
    userEntity.name = "John Doe";
    userEntity.email = "john@example.com";
    userEntity.password = "password";
    userEntity.role = "user";
    userEntity.clinicId = "c1";
    userEntity.unitId = "u1";
    userEntity.isDisabled = false;
    userEntity.unitsJson = ["u1", "u2"];
    userEntity.refreshTokenVersion = 1;

    const user = UserMapper.toDomain(userEntity);

    expect(user).toBeInstanceOf(User);
    expect(user.getId).toBe(userEntity.id);
    expect(user.getName).toBe(userEntity.name);
    expect(user.getEmail).toBe(userEntity.email);
    expect(user.getPassword).toBe(userEntity.password);
    expect(user.getRole).toBe(userEntity.role);
    expect(user.getClinicId).toBe(userEntity.clinicId);
    expect(user.getUnitId).toBe(userEntity.unitId);
    expect(user.getIsDisabled).toBe(userEntity.isDisabled);
    expect(user.getUnits).toEqual(userEntity.unitsJson);
    expect(user.getRefreshTokenVersion).toBe(userEntity.refreshTokenVersion);
  });

  it("deve mapear User para UserEntity (toPersistence)", () => {
    const user = User.restore({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      password: "password",
      role: "user",
      clinicId: "c1",
      unitId: "u1",
      isDisabled: false,
      units: ["u1", "u2"],
      refreshTokenVersion: 1,
    });

    const userEntity = UserMapper.toPersistence(user);

    expect(userEntity).toBeInstanceOf(UserEntity);
    expect(userEntity.id).toBe(user.getId);
    expect(userEntity.name).toBe(user.getName);
    expect(userEntity.email).toBe(user.getEmail);
    expect(userEntity.password).toBe(user.getPassword);
    expect(userEntity.role).toBe(user.getRole);
    expect(userEntity.clinicId).toBe(user.getClinicId);
    expect(userEntity.unitId).toBe(user.getUnitId);
    expect(userEntity.isDisabled).toBe(user.getIsDisabled);
    expect(userEntity.unitsJson).toEqual(user.getUnits);
    expect(userEntity.refreshTokenVersion).toBe(user.getRefreshTokenVersion);
  });
});

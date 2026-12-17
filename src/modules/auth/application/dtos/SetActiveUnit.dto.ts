export interface SetActiveUnitInput {
  userId: string;
  unitId: string;
}

export interface SetActiveUnitOutput {
  accessToken: string;
}

export function toSetActiveUnitResponse(accessToken: string): SetActiveUnitOutput {
  return { accessToken };
}

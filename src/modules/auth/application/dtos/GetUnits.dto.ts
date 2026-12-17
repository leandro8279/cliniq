export interface GetUnitsInput {
  userId: string;
}

export interface GetUnitsOutput {
  units: string[];
}

export function toUnitsResponse(units: string[]): GetUnitsOutput {
  return { units };
}

import { BadRequestException } from "@nestjs/common";

import type { ValidationError } from "class-validator";

interface FieldError {
  field: string;
  messages: string[];
}

// Recursivo para DTOs aninhados: days.0.intervals.1.start
const flatten = (errors: ValidationError[], parent = ""): FieldError[] =>
  errors.flatMap(({ property, constraints, children = [] }) => {
    const field = parent ? `${parent}.${property}` : property;
    const own = constraints ? [{ field, messages: Object.values(constraints) }] : [];
    return [...own, ...flatten(children, field)];
  });

export const validationExceptionFactory = (errors: ValidationError[]) => new BadRequestException({ code: "VALIDATION_ERROR", message: "Dados inválidos", details: flatten(errors) });

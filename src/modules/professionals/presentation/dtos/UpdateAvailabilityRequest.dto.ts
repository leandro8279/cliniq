import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, ValidateNested } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export enum SlotMinutes {
  MIN_15 = 15,
  MIN_20 = 20,
  MIN_30 = 30,
  MIN_45 = 45,
  MIN_60 = 60,
}

export class AvailabilityIntervalDto {
  @ApiProperty()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: "start must be in HH:mm format" })
  start!: string;

  @ApiProperty()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: "end must be in HH:mm format" })
  end!: string;
}

export class AvailabilityDayDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsEnum([0, 1, 2, 3, 4, 5, 6], { message: "weekday must be between 0 and 6" })
  weekday!: number;

  @ApiProperty({ type: [AvailabilityIntervalDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AvailabilityIntervalDto)
  intervals!: AvailabilityIntervalDto[];
}

export class UpdateAvailabilityRequestDto {
  @ApiProperty({ enum: SlotMinutes })
  @IsEnum(SlotMinutes)
  slotMinutes!: number;

  @ApiProperty({ type: [AvailabilityDayDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AvailabilityDayDto)
  days!: AvailabilityDayDto[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  confirmForce?: boolean;
}

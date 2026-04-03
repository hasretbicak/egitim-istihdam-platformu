import { IsEnum, IsInt, IsString, Max, Min, Matches } from 'class-validator';

export enum AvailabilityMode {
  ONLINE = 'ONLINE',
  ONSITE = 'ONSITE',
  BOTH = 'BOTH',
}

export class AddTeacherAvailabilityDto {
  @IsInt()
  @Min(0)
  @Max(6)
  dayOfWeek: number;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  startTime: string;

  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  endTime: string;

  @IsEnum(AvailabilityMode)
  mode: AvailabilityMode;
}
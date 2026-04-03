import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

export enum JobWorkType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  HOURLY = 'HOURLY',
}

export enum JobMode {
  ONLINE = 'ONLINE',
  ONSITE = 'ONSITE',
  BOTH = 'BOTH',
}

export class CreateJobPostDto {
  @IsString()
  @MaxLength(150)
  title: string;

  @IsString()
  @MaxLength(3000)
  description: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  district?: string;

  @IsEnum(JobWorkType)
  workType: JobWorkType;

  @IsEnum(JobMode)
  mode: JobMode;
}
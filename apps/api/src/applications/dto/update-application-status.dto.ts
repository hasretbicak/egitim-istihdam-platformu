import { IsEnum, IsString } from 'class-validator';

export enum UpdateApplicationStatusValue {
  PENDING = 'PENDING',
  SHORTLISTED = 'SHORTLISTED',
  REJECTED = 'REJECTED',
  HIRED = 'HIRED',
}

export class UpdateApplicationStatusDto {
  @IsString()
  applicationId: string;

  @IsEnum(UpdateApplicationStatusValue)
  status: UpdateApplicationStatusValue;
}
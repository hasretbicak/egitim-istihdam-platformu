import { IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateInstitutionProfileDto {
  @IsString()
  @MaxLength(150)
  institutionName: string;

  @IsString()
  @MaxLength(100)
  institutionType: string;

  @IsString()
  @MaxLength(100)
  contactName: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  contactPhone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  district?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  address?: string;
}
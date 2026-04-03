import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';

export enum RegisterRole {
  TEACHER = 'TEACHER',
  INSTITUTION = 'INSTITUTION',
}

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEnum(RegisterRole)
  role: RegisterRole;
}
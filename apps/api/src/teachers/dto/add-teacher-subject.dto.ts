import { IsString, MaxLength } from 'class-validator';

export class AddTeacherSubjectDto {
  @IsString()
  @MaxLength(100)
  subjectName: string;
}
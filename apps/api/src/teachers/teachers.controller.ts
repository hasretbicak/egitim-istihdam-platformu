import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateTeacherProfileDto } from './dto/create-teacher-profile.dto';
import { AddTeacherSubjectDto } from './dto/add-teacher-subject.dto';
import { TeachersService } from './teachers.service';
import { AddTeacherAvailabilityDto } from './dto/add-teacher-availability.dto';

@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Post('profile')
  createProfile(
    @CurrentUser() user: any,
    @Body() dto: CreateTeacherProfileDto,
  ) {
    return this.teachersService.createProfile(user.id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Get('me')
  getMyProfile(@CurrentUser() user: any) {
    return this.teachersService.getMyProfile(user.id);
  }

    @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Post('subjects')
  addSubject(
    @CurrentUser() user: any,
    @Body() dto: AddTeacherSubjectDto,
  ) {
    return this.teachersService.addSubject(user.id, dto.subjectName);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Get('subjects')
  getMySubjects(@CurrentUser() user: any) {
    return this.teachersService.getMySubjects(user.id);
  }

    @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Post('availability')
  addAvailability(
    @CurrentUser() user: any,
    @Body() dto: AddTeacherAvailabilityDto,
  ) {
    return this.teachersService.addAvailability(user.id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Get('availability')
  getMyAvailabilities(@CurrentUser() user: any) {
    return this.teachersService.getMyAvailabilities(user.id);
  }
}
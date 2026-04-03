import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateApplicationDto } from './dto/create-application.dto';
import { ApplicationsService } from './applications.service';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Post()
  createApplication(
    @CurrentUser() user: any,
    @Body() dto: CreateApplicationDto,
  ) {
    return this.applicationsService.createApplication(user.id, dto.jobPostId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Get('my')
  getMyApplications(@CurrentUser() user: any) {
    return this.applicationsService.getMyApplications(user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Get('institution')
  getApplicationsForInstitution(@CurrentUser() user: any) {
    return this.applicationsService.getApplicationsForInstitution(user.id);
  }

    @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Post('status')
  updateApplicationStatus(
    @CurrentUser() user: any,
    @Body() dto: UpdateApplicationStatusDto,
  ) {
    return this.applicationsService.updateApplicationStatus(
      user.id,
      dto.applicationId,
      dto.status as any,
    );
  }
}
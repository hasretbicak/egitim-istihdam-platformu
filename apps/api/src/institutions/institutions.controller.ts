import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateInstitutionProfileDto } from './dto/create-institution-profile.dto';
import { InstitutionsService } from './institutions.service';

@Controller('institutions')
export class InstitutionsController {
  constructor(private readonly institutionsService: InstitutionsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Post('profile')
  createProfile(
    @CurrentUser() user: any,
    @Body() dto: CreateInstitutionProfileDto,
  ) {
    return this.institutionsService.createProfile(user.id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Get('me')
  getMyProfile(@CurrentUser() user: any) {
    return this.institutionsService.getMyProfile(user.id);
  }
}
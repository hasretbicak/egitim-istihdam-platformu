import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('test')
export class TestController {
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('TEACHER')
  @Get('teacher')
  teacherRoute() {
    return {
      message: 'Sadece öğretmenler girebilir',
    };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Get('institution')
  institutionRoute() {
    return {
      message: 'Sadece kurumlar girebilir',
    };
  }
}
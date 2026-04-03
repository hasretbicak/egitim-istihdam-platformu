import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CreateJobPostDto } from './dto/create-job-post.dto';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Post()
  createJobPost(
    @CurrentUser() user: any,
    @Body() dto: CreateJobPostDto,
  ) {
    return this.jobsService.createJobPost(user.id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('INSTITUTION')
  @Get('my')
  getMyJobPosts(@CurrentUser() user: any) {
    return this.jobsService.getMyJobPosts(user.id);
  }

  @Get()
  getPublishedJobPosts() {
    return this.jobsService.getPublishedJobPosts();
  }
}
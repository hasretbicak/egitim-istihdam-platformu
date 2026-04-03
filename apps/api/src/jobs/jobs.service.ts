import { BadRequestException, Injectable } from '@nestjs/common';
import { JobStatus, Mode, WorkType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJobPostDto } from './dto/create-job-post.dto';

@Injectable()
export class JobsService {
  constructor(private readonly prisma: PrismaService) {}

  async createJobPost(userId: string, dto: CreateJobPostDto) {
    const institutionProfile = await this.prisma.institutionProfile.findUnique({
      where: { userId },
    });

    if (!institutionProfile) {
      throw new BadRequestException(
        'Önce kurum profilinizi oluşturmalısınız.',
      );
    }

    const jobPost = await this.prisma.jobPost.create({
      data: {
        institutionProfileId: institutionProfile.id,
        title: dto.title,
        description: dto.description,
        city: dto.city,
        district: dto.district,
        workType: dto.workType as WorkType,
        mode: dto.mode as Mode,
        status: JobStatus.PUBLISHED,
        publishedAt: new Date(),
      },
    });

    return {
      message: 'İlan oluşturuldu',
      jobPost,
    };
  }

  async getMyJobPosts(userId: string) {
    const institutionProfile = await this.prisma.institutionProfile.findUnique({
      where: { userId },
    });

    if (!institutionProfile) {
      throw new BadRequestException(
        'Önce kurum profilinizi oluşturmalısınız.',
      );
    }

    const jobPosts = await this.prisma.jobPost.findMany({
      where: {
        institutionProfileId: institutionProfile.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      jobPosts,
    };
  }

  async getPublishedJobPosts() {
    const jobPosts = await this.prisma.jobPost.findMany({
      where: {
        status: JobStatus.PUBLISHED,
      },
      include: {
        institutionProfile: {
          select: {
            institutionName: true,
            institutionType: true,
            city: true,
            district: true,
          },
        },
      },
      orderBy: {
        publishedAt: 'desc',
      },
    });

    return {
      jobPosts,
    };
  }
}
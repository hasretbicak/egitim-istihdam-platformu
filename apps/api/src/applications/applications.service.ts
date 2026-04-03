import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { ApplicationStatus, JobStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async createApplication(userId: string, jobPostId: string) {
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    if (!teacherProfile) {
      throw new BadRequestException(
        'Önce öğretmen profilinizi oluşturmalısınız.',
      );
    }

    const jobPost = await this.prisma.jobPost.findUnique({
      where: { id: jobPostId },
      include: {
        institutionProfile: true,
      },
    });

    if (!jobPost) {
      throw new BadRequestException('İlan bulunamadı.');
    }

    if (jobPost.status !== JobStatus.PUBLISHED) {
      throw new BadRequestException('Bu ilana şu anda başvuru yapılamaz.');
    }

    const existingApplication = await this.prisma.application.findUnique({
      where: {
        jobPostId_teacherProfileId: {
          jobPostId,
          teacherProfileId: teacherProfile.id,
        },
      },
    });

    if (existingApplication) {
      throw new BadRequestException('Bu ilana zaten başvurdunuz.');
    }

    const application = await this.prisma.application.create({
      data: {
        jobPostId,
        teacherProfileId: teacherProfile.id,
        status: ApplicationStatus.PENDING,
      },
      include: {
        jobPost: {
          select: {
            id: true,
            title: true,
            city: true,
            district: true,
            workType: true,
            mode: true,
          },
        },
      },
    });

    return {
      message: 'Başvuru başarılı',
      application,
    };
  }

  async getMyApplications(userId: string) {
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    if (!teacherProfile) {
      throw new BadRequestException(
        'Önce öğretmen profilinizi oluşturmalısınız.',
      );
    }

    const applications = await this.prisma.application.findMany({
      where: {
        teacherProfileId: teacherProfile.id,
      },
      include: {
        jobPost: {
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
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      applications,
    };
  }

  async getApplicationsForInstitution(userId: string) {
    const institutionProfile = await this.prisma.institutionProfile.findUnique({
      where: { userId },
    });

    if (!institutionProfile) {
      throw new BadRequestException(
        'Önce kurum profilinizi oluşturmalısınız.',
      );
    }

    const applications = await this.prisma.application.findMany({
      where: {
        jobPost: {
          institutionProfileId: institutionProfile.id,
        },
      },
      include: {
        jobPost: {
          select: {
            id: true,
            title: true,
            city: true,
            district: true,
            workType: true,
            mode: true,
          },
        },
        teacherProfile: {
          select: {
            id: true,
            fullName: true,
            city: true,
            district: true,
            experienceYears: true,
            graduationInfo: true,
            bio: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return {
      applications,
    };
  }

    async updateApplicationStatus(
    userId: string,
    applicationId: string,
    status: ApplicationStatus,
  ) {
    const institutionProfile = await this.prisma.institutionProfile.findUnique({
      where: { userId },
    });

    if (!institutionProfile) {
      throw new BadRequestException(
        'Önce kurum profilinizi oluşturmalısınız.',
      );
    }

    const application = await this.prisma.application.findUnique({
      where: { id: applicationId },
      include: {
        jobPost: true,
      },
    });

    if (!application) {
      throw new BadRequestException('Başvuru bulunamadı.');
    }

    if (application.jobPost.institutionProfileId !== institutionProfile.id) {
      throw new ForbiddenException(
        'Sadece kendi ilanlarınıza gelen başvuruları güncelleyebilirsiniz.',
      );
    }

    const updatedApplication = await this.prisma.application.update({
      where: { id: applicationId },
      data: {
        status,
      },
      include: {
        jobPost: {
          select: {
            id: true,
            title: true,
          },
        },
        teacherProfile: {
          select: {
            id: true,
            fullName: true,
            city: true,
            district: true,
            experienceYears: true,
          },
        },
      },
    });

    return {
      message: 'Başvuru durumu güncellendi',
      application: updatedApplication,
    };
  }
}
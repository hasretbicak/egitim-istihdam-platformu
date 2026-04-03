import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeacherProfileDto } from './dto/create-teacher-profile.dto';
import { AddTeacherAvailabilityDto } from './dto/add-teacher-availability.dto';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  async createProfile(userId: string, dto: CreateTeacherProfileDto) {
    const existingProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    if (existingProfile) {
      throw new BadRequestException('Öğretmen profili zaten mevcut.');
    }

    const profile = await this.prisma.teacherProfile.create({
      data: {
        userId,
        fullName: dto.fullName,
        phone: dto.phone,
        city: dto.city,
        district: dto.district,
        bio: dto.bio,
        experienceYears: dto.experienceYears,
        graduationInfo: dto.graduationInfo,
      },
    });

    return {
      message: 'Öğretmen profili oluşturuldu',
      profile,
    };
  }

  async getMyProfile(userId: string) {
    const profile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    return {
      profile,
    };
  }

    async addSubject(userId: string, subjectName: string) {
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    }); 

    if (!teacherProfile) {
      throw new BadRequestException(
        'Önce öğretmen profilinizi oluşturmalısınız.',
      );
    }

    const normalizedSubjectName = subjectName.trim();

    let subject = await this.prisma.subject.findUnique({
      where: { name: normalizedSubjectName },
    });

    if (!subject) {
      subject = await this.prisma.subject.create({
        data: {
          name: normalizedSubjectName,
        },
      });
    }

    const existingTeacherSubject = await this.prisma.teacherSubject.findUnique({
      where: {
        teacherProfileId_subjectId: {
          teacherProfileId: teacherProfile.id,
          subjectId: subject.id,
        },
      },
    });

    if (existingTeacherSubject) {
      throw new BadRequestException('Bu branş zaten eklenmiş.');
    }

    const teacherSubject = await this.prisma.teacherSubject.create({
      data: {
        teacherProfileId: teacherProfile.id,
        subjectId: subject.id,
      },
      include: {
        subject: true,
      },
    });

    return {
      message: 'Branş eklendi',
      teacherSubject,
    };
  }

  async getMySubjects(userId: string) {
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    if (!teacherProfile) {
      throw new BadRequestException(
        'Önce öğretmen profilinizi oluşturmalısınız.',
      );
    }

    const subjects = await this.prisma.teacherSubject.findMany({
      where: {
        teacherProfileId: teacherProfile.id,
      },
      include: {
        subject: true,
      },
      orderBy: {
        subject: {
          name: 'asc',
        },
      },
    });

    return {
      subjects,
    };
  }
  async addAvailability(userId: string, dto: AddTeacherAvailabilityDto) {
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    if (!teacherProfile) {
      throw new BadRequestException(
        'Önce öğretmen profilinizi oluşturmalısınız.',
      );
    }

    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException(
        'Başlangıç saati bitiş saatinden küçük olmalıdır.',
      );
    }

    const availability = await this.prisma.teacherAvailability.create({
      data: {
        teacherProfileId: teacherProfile.id,
        dayOfWeek: dto.dayOfWeek,
        startTime: dto.startTime,
        endTime: dto.endTime,
        mode: dto.mode,
      },
    });

    return {
      message: 'Müsaitlik bilgisi eklendi',
      availability,
    };
  }

  async getMyAvailabilities(userId: string) {
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId },
    });

    if (!teacherProfile) {
      throw new BadRequestException(
        'Önce öğretmen profilinizi oluşturmalısınız.',
      );
    }

    const availabilities = await this.prisma.teacherAvailability.findMany({
      where: {
        teacherProfileId: teacherProfile.id,
      },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });

    return {
      availabilities,
    };
  }
  

  
}
import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInstitutionProfileDto } from './dto/create-institution-profile.dto';

@Injectable()
export class InstitutionsService {
  constructor(private readonly prisma: PrismaService) {}

  async createProfile(userId: string, dto: CreateInstitutionProfileDto) {
    const existingProfile = await this.prisma.institutionProfile.findUnique({
      where: { userId },
    });

    if (existingProfile) {
      throw new BadRequestException('Kurum profili zaten mevcut.');
    }

    const profile = await this.prisma.institutionProfile.create({
      data: {
        userId,
        institutionName: dto.institutionName,
        institutionType: dto.institutionType,
        contactName: dto.contactName,
        contactPhone: dto.contactPhone,
        city: dto.city,
        district: dto.district,
        address: dto.address,
      },
    });

    return {
      message: 'Kurum profili oluşturuldu',
      profile,
    };
  }

  async getMyProfile(userId: string) {
    const profile = await this.prisma.institutionProfile.findUnique({
      where: { userId },
    });

    return {
      profile,
    };
  }
}
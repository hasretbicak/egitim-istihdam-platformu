import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { TestController } from './test/test.controller';

import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { TeachersModule } from './teachers/teachers.module';
import { InstitutionsModule } from './institutions/institutions.module';
import { JobsModule } from './jobs/jobs.module';
import { ApplicationsModule } from './applications/applications.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule, 
    AuthModule,
    TeachersModule,
    InstitutionsModule,
    JobsModule,
    ApplicationsModule,
  ],
  controllers: [AppController, TestController],
  providers: [AppService],
})
export class AppModule {}
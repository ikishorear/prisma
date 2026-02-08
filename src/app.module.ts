import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersService } from './users/users.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [PrismaModule, PrismaModule, ConfigModule.forRoot({ isGlobal: true }),
],
  controllers: [AppController],
  providers: [AppService, UsersService],
})
export class AppModule {}

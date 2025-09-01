import { Module } from '@nestjs/common';
import { ServiceController } from './service.controller';
import { ServiceService } from './service.service';
import { SailscallsService } from 'src/sailscallsClientService/sailscallsClient.service';
import { JwtService } from '@nestjs/jwt';

@Module({
  controllers: [ServiceController],
  providers: [ServiceService, SailscallsService, JwtService]
})
export class ServiceModule {}
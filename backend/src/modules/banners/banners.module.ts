import { Module } from '@nestjs/common';
import { BannersController } from './banners.controller';
import { BannersService } from './banners.service';
import { BannersStorage } from './storage/banners.storage';

@Module({
  controllers: [BannersController],
  providers: [BannersService, BannersStorage],
})
export class BannersModule {}

import { Module } from '@nestjs/common';
import { BannersModule } from './modules/banners/banners.module';

@Module({
  imports: [BannersModule],
})
export class AppModule {}

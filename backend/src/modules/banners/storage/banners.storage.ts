import { Injectable } from '@nestjs/common';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { Banner } from '../models/banner.model';

@Injectable()
export class BannersStorage {
  private readonly filePath = join(process.cwd(), 'data', 'banners.json');

  read(): Banner[] {
    if (!existsSync(this.filePath)) return [];

    return JSON.parse(readFileSync(this.filePath, 'utf-8')) as Banner[];
  }

  write(banners: Banner[]): void {
    writeFileSync(this.filePath, JSON.stringify(banners, null, 2), 'utf-8');
  }
}

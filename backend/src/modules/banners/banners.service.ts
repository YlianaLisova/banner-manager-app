import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { BannersStorage } from './storage/banners.storage';
import { Banner } from './models/banner.model';
import { CreateBannerDto } from './dto/create-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';

@Injectable()
export class BannersService {
  constructor(private readonly storage: BannersStorage) {}

  findAll(): Banner[] {
    return this.storage.read();
  }

  findOne(id: string): Banner {
    const banner = this.storage.read().find(b => b.id === id);

    if (!banner) throw new NotFoundException(`Banner ${id} not found`);

    return banner;
  }

  create(dto: CreateBannerDto): Banner {
    const banners = this.storage.read();
    const entry: Banner = {
      id: randomUUID(),
      name: dto.name,
      image: dto.image,
      createdAt: new Date().toISOString(),
    };

    banners.push(entry);
    this.storage.write(banners);

    return entry;
  }

  update(id: string, dto: UpdateBannerDto): Banner {
    const banners = this.storage.read();
    const idx = banners.findIndex(b => b.id === id);

    if (idx === -1) throw new NotFoundException(`Banner ${id} not found`);

    banners[idx] = { ...banners[idx], ...dto };
    this.storage.write(banners);

    return banners[idx];
  }

  remove(id: string): void {
    const banners = this.storage.read();
    const filtered = banners.filter(b => b.id !== id);

    if (filtered.length === banners.length) {
      throw new NotFoundException(`Banner ${id} not found`);
    }

    this.storage.write(filtered);
  }
}

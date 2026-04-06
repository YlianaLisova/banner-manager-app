export interface Banner {
  id: string;
  name: string;
  image: string;
  createdAt: string;
}

export type BannerPayload = Pick<Banner, 'name' | 'image'>;

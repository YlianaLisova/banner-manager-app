import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Banner, BannerPayload } from '../models/banner.model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BannerService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/banners`;

  readonly banners = signal<Banner[]>([]);

  fetchAll() {
    return this.http.get<Banner[]>(this.apiUrl).pipe(
      tap(data => this.banners.set(data))
    );
  }

  create(payload: BannerPayload) {
    return this.http.post<Banner>(this.apiUrl, payload).pipe(
      tap(created => this.banners.update(list => [...list, created]))
    );
  }

  update(id: string, payload: BannerPayload) {
    return this.http.put<Banner>(`${this.apiUrl}/${id}`, payload).pipe(
      tap(updated =>
        this.banners.update(list => list.map(b => (b.id === id ? updated : b)))
      )
    );
  }

  remove(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.banners.update(list => list.filter(b => b.id !== id)))
    );
  }
}

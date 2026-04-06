import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { BannerService } from '../../services/banner.service';
import { Banner } from '../../models/banner.model';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { BannerRoute } from '../../models/banner-route.enum';

@Component({
  selector: 'bm-banner-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, MatButtonModule, MatIconModule, MatToolbarModule, FooterComponent],
  templateUrl: './banner-detail.component.html',
  styleUrl: './banner-detail.component.scss',
})
export class BannerDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly bannerService = inject(BannerService);
  private readonly destroyRef = inject(DestroyRef);

  readonly banner = signal<Banner | null>(null);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    const cached = this.bannerService.banners().find(b => b.id === id);

    if (cached) {
      this.banner.set(cached);
    } else {
      this.bannerService.fetchAll()
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          const found = this.bannerService.banners().find(b => b.id === id);

          this.banner.set(found ?? null);
        });
    }
  }

  protected edit() {
    this.router.navigate([BannerRoute.Edit, this.banner()!.id]);
  }

  protected goBack() {
    this.router.navigate([BannerRoute.List]);
  }
}

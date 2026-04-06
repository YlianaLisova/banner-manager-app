import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BannerService } from '../../services/banner.service';
import { BannerCardComponent } from '../../components/banner-card/banner-card.component';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { BannerRoute } from '../../models/banner-route.enum';

@Component({
  selector: 'bm-banner-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    BannerCardComponent,
    FooterComponent,
  ],
  templateUrl: './banner-list.component.html',
  styleUrl: './banner-list.component.scss',
})
export class BannerListComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly bannerService = inject(BannerService);
  private readonly destroyRef = inject(DestroyRef);

  readonly banners = this.bannerService.banners;
  readonly loading = signal(false);

  ngOnInit() {
    this.loading.set(true);
    this.bannerService.fetchAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        complete: () => this.loading.set(false),
        error: () => this.loading.set(false),
      });
  }

  protected goToCreate() {
    this.router.navigate([BannerRoute.Create]);
  }

  protected viewBanner(id: string) {
    this.router.navigate([BannerRoute.List, id]);
  }

  protected editBanner(id: string) {
    this.router.navigate([BannerRoute.Edit, id]);
  }

  protected deleteBanner(id: string) {
    this.bannerService.remove(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }
}

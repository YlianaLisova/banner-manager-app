import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { BannerService } from '../../services/banner.service';
import { BannerUploadComponent } from '../../components/banner-upload/banner-upload.component';
import { FooterComponent } from '../../../../shared/components/footer/footer.component';
import { BannerRoute } from '../../models/banner-route.enum';

@Component({
  selector: 'bm-banner-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    BannerUploadComponent,
    FooterComponent,
  ],
  templateUrl: './banner-form.component.html',
  styleUrl: './banner-form.component.scss',
})
export class BannerFormComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly bannerService = inject(BannerService);
  private readonly destroyRef = inject(DestroyRef);

  readonly imagePreview = signal<string | null>(null);
  readonly isEditMode = signal(false);
  readonly saving = signal(false);

  private editId: string | null = null;

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) return;

    this.isEditMode.set(true);
    this.editId = id;

    const existing = this.bannerService.banners().find(banner => banner.id === id);

    if (existing) {
      this.form.patchValue({ name: existing.name });
      this.imagePreview.set(existing.image);
    } else {
      this.bannerService.fetchAll()
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          const banner = this.bannerService.banners().find(b => b.id === id);

          if (banner) {
            this.form.patchValue({ name: banner.name });
            this.imagePreview.set(banner.image);
          }
        });
    }
  }

  protected save() {
    if (this.form.invalid || !this.imagePreview()) return;

    const payload = {
      name: this.form.value.name!,
      image: this.imagePreview()!,
    };

    this.saving.set(true);

    const request$ =
      this.isEditMode() && this.editId
        ? this.bannerService.update(this.editId, payload)
        : this.bannerService.create(payload);

    request$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => this.router.navigate([BannerRoute.List]),
        error: () => this.saving.set(false),
      });
  }

  protected goBack() {
    this.router.navigate([BannerRoute.List]);
  }
}

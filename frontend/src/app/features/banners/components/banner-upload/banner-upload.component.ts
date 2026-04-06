import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'bm-banner-upload',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './banner-upload.component.html',
  styleUrl: './banner-upload.component.scss',
})
export class BannerUploadComponent {
  @Input() previewSrc: string | null = null;

  @Output() readonly fileSelected = new EventEmitter<string>();
  @Output() readonly imageCleared = new EventEmitter<void>();

  protected onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => this.fileSelected.emit(reader.result as string);
    reader.readAsDataURL(file);
  }
}

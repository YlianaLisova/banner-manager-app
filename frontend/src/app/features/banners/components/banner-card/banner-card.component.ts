import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Banner } from '../../models/banner.model';

@Component({
  selector: 'bm-banner-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './banner-card.component.html',
  styleUrl: './banner-card.component.scss',
})
export class BannerCardComponent {
  @Input({ required: true }) banner!: Banner;

  @Output() readonly view = new EventEmitter<string>();
  @Output() readonly edit = new EventEmitter<string>();
  @Output() readonly delete = new EventEmitter<string>();
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'bm-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer>
      <span>© Banner Manager</span>
      <span>v1.0.0</span>
    </footer>
  `,
  styles: [
    `
      footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        font-size: 13px;
        border-top: 1px solid silver;
        margin-top: auto;
      }
    `,
  ],
})
export class FooterComponent {}

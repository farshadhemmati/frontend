import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, RouterLink, MatButtonModule, MatIconModule, MatListModule],
})
export class ButtonComponent {
  protected isExternalLink = computed(() => this.populateIsExternalLink());

  label = input<string>();
  icon = input<string>();
  disabled = input(false);
  isIconButton = input(false);
  color = input<'primary' | 'accent' | 'warn'>('primary');
  background = input<'primary' | 'none'>('primary');
  routerLink = input<string>();
  queryParams = input<Record<string, string | number | boolean>>();
  title = input<string>();

  private populateIsExternalLink(): boolean {
    return !!(
      this.routerLink()?.toString()?.startsWith('https://') ||
      this.routerLink()?.toString()?.startsWith('http://')
    );
  }
}

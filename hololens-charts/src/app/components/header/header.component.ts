import {
  ChangeDetectionStrategy,
  Component,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { outputFromObservable } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { ButtonComponent } from '@components/button/button.component';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, ButtonComponent],
})
export class HeaderComponent implements OnInit {
  private _clickBack = new Subject<void>();
  protected isClickBackObserved = signal(false);

  title = input.required<string>();
  subtitle = input<string>();
  icon = input<string>('');

  clickBack = outputFromObservable(this._clickBack);

  back(): void {
    this._clickBack.next();
  }

  ngOnInit(): void {
    this.isClickBackObserved.set(this._clickBack.observed);
  }
}

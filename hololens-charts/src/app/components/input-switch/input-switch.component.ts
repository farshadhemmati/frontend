import {
  ChangeDetectionStrategy,
  Component,
  HostBinding,
  forwardRef,
  input,
  signal,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { InputBaseComponent } from '../input-base/input-base.component';

@Component({
  selector: 'app-input-switch',
  imports: [MatSlideToggleModule, FormsModule, ReactiveFormsModule],
  templateUrl: './input-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputSwitchComponent),
      multi: true,
    },
    {
      provide: InputBaseComponent,
      useExisting: forwardRef(() => InputSwitchComponent),
    },
  ],
})
export class InputSwitchComponent
  extends InputBaseComponent<boolean>
  implements ControlValueAccessor
{
  @HostBinding('class') class = 'nax-input-switch';

  protected value = signal(false);

  label = input<string>();
  icon = input<string>();

  // * --- Control value accessor implementation ---
  onChangeValue(value: boolean): void {
    this.value.set(value);
    this.onTouch();
    this.onChange(value);
  }

  writeValue(value: boolean): void {
    this.value.set(value);
  }
  // * --------
}

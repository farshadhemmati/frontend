import {
  ChangeDetectionStrategy,
  Component,
  Injector,
  OnInit,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';
import { NgControl } from '@angular/forms';
import { Nullable } from '@models/nullable.model';

@Component({
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export abstract class InputBaseComponent<T> implements OnInit {
  private readonly injector = inject(Injector);

  protected _disabled = false;

  disabled = input(false);
  inputId = input<string>();
  ngControl?: Nullable<NgControl>;

  constructor() {
    this.setDisabledStateEffect();
  }

  ngOnInit(): void {
    this.ngControl = this.injector.get(NgControl, null);
  }

  isInvalid(): boolean {
    return (
      !!this.ngControl?.control?.invalid &&
      !!this.ngControl?.control?.touched &&
      !!this.ngControl?.control?.dirty
    );
  }

  abstract onChangeValue(value: T): void;
  abstract writeValue(value: T): void;

  // eslint-disable-next-line @typescript-eslint/no-empty-function, @typescript-eslint/no-unused-vars
  onChange = (_: unknown): void => {};
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  onTouch = (): void => {};

  registerOnChange(fn: (_: unknown) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled = isDisabled;
  }

  private setDisabledStateEffect(): void {
    effect(() => {
      const disabled = this.disabled();
      untracked(() => this.setDisabledState(disabled));
    });
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  effect,
  forwardRef,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { checkFilesType } from '@app/utils/file-manipulation.utils';
import { Nullable } from '@models/nullable.model';
import { ButtonComponent } from '../button/button.component';
import { InputBaseComponent } from '../input-base/input-base.component';

@Component({
  selector: 'app-input-file',
  templateUrl: './input-file.component.html',
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputFileComponent),
      multi: true,
    },
    {
      provide: InputBaseComponent,
      useExisting: forwardRef(() => InputFileComponent),
    },
  ],
  imports: [FormsModule, MatCardModule, MatProgressBarModule, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputFileComponent extends InputBaseComponent<FileList> {
  protected value = signal<Nullable<FileList>>(null);

  inputFile = viewChild<ElementRef<HTMLInputElement>>('InputFile');

  accept = input.required<string>();
  multiple = input(true);
  isLoading = input(false);

  constructor() {
    super();
    this.resetValueEffect();
  }

  @HostListener('dropPayload', ['$event']) onDropPayload(
    event: FileList,
  ): void {
    this.onChangeValue(event);
  }

  // * --- Control value accessor implementation ---
  onChangeValue(files: Nullable<FileList>): void {
    if (!files?.length) return;
    if (!checkFilesType(files, this.accept())) {
      const inputFile = this.inputFile();
      if (inputFile) inputFile.nativeElement.value = '';

      return;
    }
    this.value.set(files);
    this.onTouch();
    this.onChange(files);
  }

  writeValue(value: Nullable<FileList>): void {
    this.value.set(value);
  }
  // * --------

  protected onClick(event: Event): void {
    this.inputFile()?.nativeElement.click();
    event.stopPropagation();
  }

  private resetValueEffect(): void {
    effect(() => {
      if (this.value()) return;

      untracked(() => {
        const inputElement = this.inputFile()?.nativeElement;
        if (!inputElement) return;

        inputElement.value = '';
      });
    });
  }
}

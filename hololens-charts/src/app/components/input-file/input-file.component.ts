import {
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
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Nullable } from '@models/nullable.model';
import { FileManipulation } from '@utils/file-manipulation';
import { InputBaseComponent } from '../input-base/input-base';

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
  imports: [FormsModule, MatButtonModule, MatCardModule, MatProgressBarModule],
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
    if (!FileManipulation.checkFilesType(files, this.accept())) {
      const inputFile = this.inputFile();
      if (inputFile) inputFile.nativeElement.value = '';

      return;
    }
    this.value.set(files);
    this.onTouch();
    this.onChange(files);
  }

  writeValue(value: Nullable<FileList>): void {
    console.log('value', value);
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

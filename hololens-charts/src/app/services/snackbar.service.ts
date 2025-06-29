import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  DEFAULT_SNACKBAR_OPTIONS,
  SNACKBAR_DURATION,
} from '@app/constants/snackbar';
import { SnackbarInfo } from '@app/models/snackbar.model';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  private readonly matSnackBar = inject(MatSnackBar);

  showMessage(snackbarInfo: SnackbarInfo): void {
    const { message, action, duration } = snackbarInfo;
    this.matSnackBar.open(message, action ?? '✕', {
      ...DEFAULT_SNACKBAR_OPTIONS,
      duration: duration ?? SNACKBAR_DURATION,
    });
  }
}

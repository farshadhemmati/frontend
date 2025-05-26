import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarInfo } from '@app/models/snackbar.model';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  private readonly matSnackBar = inject(MatSnackBar);

  showMessage(snackbarInfo: SnackbarInfo): void {
    const { message, action, duration } = snackbarInfo;
    this.matSnackBar.open(message, action ?? 'Cerrar', {
      duration: duration ?? 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }
}

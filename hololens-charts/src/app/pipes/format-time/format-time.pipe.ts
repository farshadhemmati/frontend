import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'appFormatTime',
})
export class FormatTimePipe implements PipeTransform {
  transform(milliseconds: number | string): string {
    const numberValue =
      typeof milliseconds === 'string'
        ? parseFloat(milliseconds)
        : milliseconds;

    const totalMs = Math.floor(numberValue);
    const minutes = Math.floor(totalMs / 60000);
    const seconds = Math.floor((totalMs % 60000) / 1000);
    const ms = totalMs % 1000;

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${ms.toString().padStart(3, '0')}`;
  }
}

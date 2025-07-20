import { Pipe, PipeTransform } from '@angular/core';
import { msTimeToExperimentTime } from '@app/utils/experiment-data-parse';

@Pipe({
  name: 'appFormatTime',
})
export class FormatTimePipe implements PipeTransform {
  transform(milliseconds: number | string): string {
    const numberValue =
      typeof milliseconds === 'string'
        ? parseFloat(milliseconds)
        : milliseconds;

    return msTimeToExperimentTime(numberValue);
  }
}

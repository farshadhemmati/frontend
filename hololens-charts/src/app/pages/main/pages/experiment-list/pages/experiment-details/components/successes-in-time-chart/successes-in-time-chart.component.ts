import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '@app/components/header/header.component';
import { CustomCellDirective } from '@app/components/table/directives/custom-cell.directive.ts/custom-cell.directive';
import { TableComponent } from '@app/components/table/table.component';

@Component({
  selector: 'app-successes-in-time-chart',
  imports: [
    MatIconModule,
    AsyncPipe,
    CustomCellDirective,
    TableComponent,
    HeaderComponent,
  ],
  templateUrl: './successes-in-time-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuccessesInTimeChartComponent {}

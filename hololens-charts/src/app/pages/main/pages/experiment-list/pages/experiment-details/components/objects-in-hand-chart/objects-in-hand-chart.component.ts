import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '@app/components/header/header.component';
import { CustomCellDirective } from '@app/components/table/directives/custom-cell.directive.ts/custom-cell.directive';
import { TableComponent } from '@app/components/table/table.component';

@Component({
  selector: 'app-objects-in-hand-chart',
  imports: [
    MatIconModule,
    AsyncPipe,
    CustomCellDirective,
    TableComponent,
    HeaderComponent,
  ],
  templateUrl: './objects-in-hand-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ObjectsInHandChartComponent {}

import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { TableComponent } from '@app/components/table/table.component';
import { ExperimentInfo } from '@app/models/experiment.model';
import { ExperimentApiFacadeService } from '@app/services/experiment-api-facade.service';
import { AppStateService } from '@app/state-management/app-state.service';
import { tap } from 'rxjs';

@Component({
  selector: 'app-experiment-data',
  imports: [MatIconModule, MatButtonModule, AsyncPipe, TableComponent],
  templateUrl: './experiment-data.component.html',
})
export class ExperimentDataComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);
  private readonly appStateService = inject(AppStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected tableData$ = this.experimentApiService
    .getExperimentsTableInfo()
    .pipe(tap((data) => console.log(data)));

  protected goToDetailsPage(id: ExperimentInfo['id']): void {
    this.appStateService.setValue('selectedExperiment', id);
    this.router.navigate([id], { relativeTo: this.route });
  }
}

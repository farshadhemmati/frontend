import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonComponent } from '@app/components/button/button.component';
import { TableComponent } from '@app/components/table/table.component';
import { ExperimentInfo } from '@app/models/experiment.model';
import { ExperimentApiFacadeService } from '@app/services/experiment-api-facade.service';
import { AppStateService } from '@app/state-management/app-state.service';

@Component({
  selector: 'app-experiment-data',
  imports: [
    MatIconModule,
    MatButtonModule,
    AsyncPipe,
    TableComponent,
    ButtonComponent,
  ],
  templateUrl: './experiment-data.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperimentDataComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);
  private readonly appStateService = inject(AppStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected tableData$ = this.experimentApiService.getExperimentsTableInfo();

  protected goToDetailsPage(id: ExperimentInfo['id']): void {
    this.setSelectedExperiment(id);
    this.router.navigate([id], { relativeTo: this.route });
  }

  protected goTo3DViewerPage(id: ExperimentInfo['id']): void {
    this.setSelectedExperiment(id);
    this.router.navigate([id, '3d-viewer'], { relativeTo: this.route });
  }

  private setSelectedExperiment(id: ExperimentInfo['id']): void {
    this.appStateService.setValue('selectedExperiment', id);
  }
}

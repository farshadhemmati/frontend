import { AsyncPipe } from '@angular/common';
import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { InputFileComponent } from '@app/components/input-file/input-file.component';
import { Nullable } from '@app/models/nullable.model';
import { DataApiService } from '@app/services/data-api.service';
import { map, Observable } from 'rxjs';
import { TableDataWithPaginator } from './main.models';

@Component({
  selector: 'app-main',
  imports: [
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    AsyncPipe,
    InputFileComponent,
  ],
  templateUrl: './main.component.html',
})
export class MainComponent {
  private readonly dataApiService = inject(DataApiService);
  private readonly paginator = viewChild(MatPaginator);

  protected tableData$ = computed(() => this.populateTableData$());
  protected selectedFiles = signal<Nullable<FileList>>(null);
  protected isLoading = signal(false);

  private populateTableData$(): Nullable<Observable<TableDataWithPaginator>> {
    const selectedFiles = this.selectedFiles();
    if (!selectedFiles?.length) return null;

    return this.dataApiService.uploadCsvData(selectedFiles[0]).pipe(
      map((tableData) => {
        const dataSource = new MatTableDataSource(tableData.rows);
        dataSource.paginator = this.paginator() ?? null;
        return { ...tableData, dataSource };
      }),
    );
  }
}

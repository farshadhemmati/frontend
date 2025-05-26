import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  computed,
  contentChild,
  input,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Nullable } from '@app/models/nullable.model';
import { TableData, TableDataWithPaginator } from '@app/models/table.model';
import { PAGINATION_OPTIONS } from './table.component.config';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  standalone: true,
  imports: [FormsModule, MatTableModule, MatPaginatorModule, NgTemplateOutlet],
})
export class TableComponent<T extends TableData<unknown>> {
  private readonly paginator = viewChild.required(MatPaginator);

  protected readonly paginationOptions = PAGINATION_OPTIONS;
  protected readonly actionsTemplate =
    contentChild<TemplateRef<unknown>>('actionsTemplate');
  protected readonly emptyStateTemplate =
    contentChild<TemplateRef<unknown>>('emptyStateTemplate');

  protected displayedColumns = computed(() => {
    const columns = this.columns() ?? this._tableData()?.headers ?? [];
    return this.actionsTemplate() ? [...columns, 'actions'] : columns;
  });
  protected _tableData = computed(() => this.populateTableData());

  tableData = input.required<Nullable<T>>();
  columns = input<string[]>();

  private populateTableData(): Nullable<TableDataWithPaginator<T>> {
    const tableData = this.tableData();
    if (!tableData) return null;

    const dataSource = new MatTableDataSource(tableData.rows);
    dataSource.paginator = this.paginator();
    return { ...tableData, dataSource };
  }
}

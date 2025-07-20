import { MatTableDataSource } from '@angular/material/table';

export interface TableData<SourceType> {
  headers: string[];
  rows: SourceType[];
  length: number;
}

export interface TableDataWithPaginator<T extends TableData<unknown>>
  extends Pick<T, 'headers' | 'length'> {
  dataSource: MatTableDataSource<T['rows'][number]>;
}

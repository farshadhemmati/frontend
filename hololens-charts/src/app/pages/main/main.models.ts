import { MatTableDataSource } from '@angular/material/table';
import { CsvTableDataResponse } from '@app/models/experiment-data.model';

export interface TableDataWithPaginator
  extends Pick<CsvTableDataResponse, 'headers' | 'length'> {
  dataSource: MatTableDataSource<CsvTableDataResponse['rows'][0]>;
}

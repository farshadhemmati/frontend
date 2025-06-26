import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableData } from '@app/models/table.model';
import { TableComponent } from './table.component';

type TableComponentType = TableData<unknown>;

describe('TableComponent', () => {
  let component: TableComponent<TableComponentType>;
  let fixture: ComponentFixture<TableComponent<TableComponentType>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    fixture.componentRef.setInput('accept', undefined);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

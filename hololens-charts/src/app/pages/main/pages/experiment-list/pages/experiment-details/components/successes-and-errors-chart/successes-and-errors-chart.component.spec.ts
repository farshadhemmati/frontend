import { TestBed } from '@angular/core/testing';
import { SuccessesAndErrorsChartComponent } from './successes-and-errors-chart.component';

describe('SuccessesAndErrorsChartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccessesAndErrorsChartComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(SuccessesAndErrorsChartComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(SuccessesAndErrorsChartComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Hello, hololens-charts',
    );
  });
});

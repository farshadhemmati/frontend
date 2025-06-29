import { TestBed } from '@angular/core/testing';
import { ObjectsInHandChartComponent } from './objects-in-hand-chart.component';

describe('ObjectsInHandChartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectsInHandChartComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(ObjectsInHandChartComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(ObjectsInHandChartComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Hello, hololens-charts',
    );
  });
});

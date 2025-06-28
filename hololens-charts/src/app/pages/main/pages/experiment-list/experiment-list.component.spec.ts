import { TestBed } from '@angular/core/testing';
import { ExperimentListComponent } from './experiment-list.component';

describe('ExperimentListComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExperimentListComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(ExperimentListComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(ExperimentListComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Hello, hololens-charts',
    );
  });
});

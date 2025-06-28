import { TestBed } from '@angular/core/testing';
import { Experiment3DViewerComponent } from './experiment-3d-viewer.component';

describe('Experiment3DViewerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experiment3DViewerComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(Experiment3DViewerComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(Experiment3DViewerComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Hello, hololens-charts',
    );
  });
});

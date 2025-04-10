import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SidenavComponent } from '@app/components/sidenav/sidenav.component';
import { NavigationButton } from '@app/models/navigation.model';

@Component({
  selector: 'app-main',
  imports: [FormsModule, MatToolbarModule, SidenavComponent],
  templateUrl: './main.component.html',
})
export class MainComponent {
  protected readonly navigationButtons: NavigationButton[] = [
    { path: 'experiment-data', label: 'Experiment Data', icon: 'analytics' },
    {
      path: 'upload-experiment',
      label: 'Upload Experiment Data',
      icon: 'upload_file',
    },
  ];
}

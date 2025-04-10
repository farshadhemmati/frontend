import { Component, HostBinding, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NavigationButton } from '@app/models/navigation.model';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  standalone: true,
  imports: [
    RouterLink,
    RouterOutlet,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
  ],
})
export class SidenavComponent {
  @HostBinding('class') class = 'paginated-page';

  navigationButtons = input.required<NavigationButton[]>();
}

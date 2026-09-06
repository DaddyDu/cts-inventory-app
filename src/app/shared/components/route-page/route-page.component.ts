import { Component, input } from '@angular/core';

@Component({
  selector: 'app-route-page',
  standalone: true,
  templateUrl: './route-page.component.html',
  styleUrl: './route-page.component.css',
})
export class RoutePageComponent {
  readonly title = input<string>('Page');
  readonly description = input<string>('Manage your inventory operations.');
}

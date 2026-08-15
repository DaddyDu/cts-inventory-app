import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Check } from '@primeicons/angular/check';
@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  templateUrl: './dashboard-header.component.html',
  styleUrl: './dashboard-header.component.css',
  imports:[ButtonModule,Check]
})
export class DashboardHeaderComponent {}

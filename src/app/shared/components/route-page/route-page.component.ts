import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

export interface SummaryMetric {
  label: string;
  value: string;
  trend: string;
  tone: 'blue' | 'green' | 'amber' | 'rose';
}

export interface SummaryRow {
  label: string;
  value: string;
  status?: 'success' | 'warning' | 'neutral';
  meta?: string;
}

@Component({
  selector: 'app-route-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './route-page.component.html',
  styleUrl: './route-page.component.css',
})
export class RoutePageComponent {
  readonly title = input<string>('Page');
  readonly description = input<string>('Manage your inventory operations.');
  readonly metrics = input<SummaryMetric[]>([]);
  readonly rows = input<SummaryRow[]>([]);
}

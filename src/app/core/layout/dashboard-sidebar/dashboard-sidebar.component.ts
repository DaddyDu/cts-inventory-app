import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
}

interface NavGroup {
  title: string;
  route: string;
  expanded: boolean;
  children?: NavItem[];
}

@Component({
  selector: 'app-dashboard-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-sidebar.component.html',
  styleUrl: './dashboard-sidebar.component.css',
})
export class DashboardSidebarComponent {
  readonly groups = input<NavGroup[]>([]);
  readonly toggleGroup = output<NavGroup>();

  onToggleGroup(group: NavGroup): void {
    this.toggleGroup.emit(group);
  }
}

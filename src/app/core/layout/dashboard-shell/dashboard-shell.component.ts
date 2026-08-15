import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { DashboardHeaderComponent } from '../dashboard-header/dashboard-header.component';
import { DashboardSidebarComponent } from '../dashboard-sidebar/dashboard-sidebar.component';
import { DashboardFooterComponent } from '../dashboard-footer/dashboard-footer.component';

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
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, DashboardHeaderComponent, DashboardSidebarComponent, DashboardFooterComponent],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.css',
})
export class DashboardShellComponent {
  private readonly router = inject(Router);

  readonly currentTitle = signal('Overview');
  readonly sidebarOpen = signal(false);

  readonly groups: NavGroup[] = [
    {
      title: 'Dashboard',
      route: '/dashboard/overview',
      expanded: true,
    },
    {
      title: 'Products',
      route: '/dashboard/products/collections',
      expanded: true,
      children: [
        { label: 'Collections', route: '/dashboard/products/collections' },
        { label: 'Inventory', route: '/dashboard/products/inventory' },
        { label: 'Purchase Orders', route: '/dashboard/products/purchase-orders' },
        { label: 'Blended Products', route: '/dashboard/products/blended-products' },
      ],
    },
    {
      title: 'Settings',
      route: '/dashboard/settings/users',
      expanded: true,
      children: [
        { label: 'Users', route: '/dashboard/settings/users' },
        { label: 'Suppliers', route: '/dashboard/settings/suppliers' },
      ],
    },
  ];

  readonly activeSummary = computed(() => `Dashboard / ${this.currentTitle()}`);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateCurrentTitle();
        this.sidebarOpen.set(false);
      });

    this.updateCurrentTitle();
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }

  toggleGroup(group: NavGroup): void {
    if (group.children?.length) {
      group.expanded = !group.expanded;
    }
  }

  private updateCurrentTitle(): void {
    const url = this.router.url;
    const titleMap: Record<string, string> = {
      '/dashboard/overview': 'Overview',
      '/dashboard/products/collections': 'Collections',
      '/dashboard/products/inventory': 'Inventory',
      '/dashboard/products/purchase-orders': 'Purchase Orders',
      '/dashboard/products/blended-products': 'Blended Products',
      '/dashboard/settings/users': 'Users',
      '/dashboard/settings/suppliers': 'Suppliers',
    };

    this.currentTitle.set(titleMap[url] ?? 'Overview');
  }
}


import { Routes } from '@angular/router';

import { authGuard } from './features/auth/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./core/layout/dashboard-shell/dashboard-shell.component').then((m) => m.DashboardShellComponent),
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full',
      },
      {
        path: 'overview',
        title: 'Overview',
        loadComponent: () =>
          import('./features/dashboard/overview/overview.page').then((m) => m.OverviewPageComponent),
      },
      {
        path: 'products',
        redirectTo: 'products/collections',
        pathMatch: 'full',
      },
      {
        path: 'products/collections',
        title: 'Collections',
        loadComponent: () =>
          import('./features/products/collections/collections.page').then((m) => m.CollectionsPageComponent),
      },
      {
        path: 'products/inventory',
        title: 'Inventory',
        loadComponent: () =>
          import('./features/products/inventory/inventory.page').then((m) => m.InventoryPageComponent),
      },
      {
        path: 'products/purchase-orders',
        title: 'Purchase Orders',
        loadComponent: () =>
          import('./features/products/purchase-orders/purchase-orders.page').then((m) => m.PurchaseOrdersPageComponent),
      },
      {
        path: 'products/blended-products',
        title: 'Blended Products',
        loadComponent: () =>
          import('./features/products/blended-products/blended-products.page').then((m) => m.BlendedProductsPageComponent),
      },
      {
        path: 'settings',
        redirectTo: 'settings/users',
        pathMatch: 'full',
      },
      {
        path: 'settings/users',
        title: 'Users',
        loadComponent: () =>
          import('./features/settings/users/users.page').then((m) => m.UsersPageComponent),
      },
      {
        path: 'settings/suppliers',
        title: 'Suppliers',
        loadComponent: () =>
          import('./features/settings/suppliers/suppliers.page').then((m) => m.SuppliersPageComponent),
      },
    ],
  },
];

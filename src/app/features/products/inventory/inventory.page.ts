import { Component } from '@angular/core';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [RoutePageComponent],
  templateUrl: './inventory.page.html',
})
export class InventoryPageComponent {}

import { Component } from '@angular/core';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';

@Component({
  selector: 'app-purchase-orders-page',
  standalone: true,
  imports: [RoutePageComponent],
  templateUrl: './purchase-orders.page.html',
})
export class PurchaseOrdersPageComponent {}

import { Component } from '@angular/core';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';

@Component({
  selector: 'app-blended-products-page',
  standalone: true,
  imports: [RoutePageComponent],
  templateUrl: './blended-products.page.html',
})
export class BlendedProductsPageComponent {}

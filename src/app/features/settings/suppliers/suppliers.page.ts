import { Component } from '@angular/core';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';

@Component({
  selector: 'app-suppliers-page',
  standalone: true,
  imports: [RoutePageComponent],
  templateUrl: './suppliers.page.html',
})
export class SuppliersPageComponent {}

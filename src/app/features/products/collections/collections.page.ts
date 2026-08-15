import { Component } from '@angular/core';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';

@Component({
  selector: 'app-collections-page',
  standalone: true,
  imports: [RoutePageComponent],
  templateUrl: './collections.page.html',
})
export class CollectionsPageComponent {}

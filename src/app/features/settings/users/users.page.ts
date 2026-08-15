import { Component } from '@angular/core';

import { RoutePageComponent } from '../../../shared/components/route-page/route-page.component';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [RoutePageComponent],
  templateUrl: './users.page.html',
})
export class UsersPageComponent {}

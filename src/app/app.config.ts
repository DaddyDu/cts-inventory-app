import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';   
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
        license: 'eyJpZCI6ImRjY2E5NzNjLTY0NzctNDNkMy04NzM2LTIxZWViZWZiNzE2NCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3ODY4MTgwMzksImV4cCI6MTgxODM1NDAzOX0.awG8iffGnpaR4buRHFKQ7Jb3fvuHusJC8seCH46sB0B2GJ1SmEhxHIcEF1bA0QTjne7UATVUYfwBDGIGCqQeCQ',
        theme: {
            preset: Aura
        }
    })
  ]
};

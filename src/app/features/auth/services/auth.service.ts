import { Injectable, signal } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly isAuthenticated = signal(false);

  login(credentials: LoginRequest): Observable<AuthResponse> {
    const response: AuthResponse = {
      token: 'mock-jwt-token-12345',
      user: {
        id: 1,
        name: 'CTS User',
        email: credentials.email,
      },
    };

    this.isAuthenticated.set(true);

    return of(response).pipe(delay(500));
  }

  logout(): void {
    this.isAuthenticated.set(false);
  }
}

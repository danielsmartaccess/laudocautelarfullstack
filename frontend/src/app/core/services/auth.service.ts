import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment';

interface AuthResponse {
  token: string;
  user: {
    id: number;
    nome: string;
    email: string;
  };
}

interface DecodedToken {
  id: number;
  nome: string;
  email: string;
  exp?: number;
}

/**
 * Serviço responsável por autenticação e sessão (Trabalho 2).
 * - Persiste o token JWT emitido pelo backend.
 * - Expõe o usuário autenticado via signals para que componentes e guards
 *   reajam automaticamente às mudanças de sessão.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiBaseUrl = environment.apiBaseUrl;
  private readonly tokenStorageKey = 'laudo_token';
  private readonly bypassToken = '__bypass__';
  private readonly bypassUser: DecodedToken = {
    id: 0,
    nome: 'Acesso livre',
    email: 'dev@local'
  };
  private readonly userSignal = signal<DecodedToken | null>(null);
  readonly user = computed(() => this.userSignal());

  constructor(private http: HttpClient, private router: Router) {
    if (environment.bypassAuth) {
      this.applyBypassSession();
    } else {
      this.restoreSession();
    }
  }

  login(email: string, senha: string): Observable<AuthResponse> {
    if (environment.bypassAuth) {
      this.applyBypassSession();
      return of({ token: this.bypassToken, user: this.bypassUser });
    }

    return this.http
      .post<AuthResponse>(`${this.apiBaseUrl}/login`, { email, senha })
      .pipe(
        tap(({ token }) => {
          localStorage.setItem(this.tokenStorageKey, token);
          this.userSignal.set(this.decodeToken(token));
        })
      );
  }

  logout(redirectToLogin = true) {
    if (environment.bypassAuth) {
      this.applyBypassSession();
      if (redirectToLogin) {
        this.router.navigate(['/laudos']);
      }
      return;
    }

    localStorage.removeItem(this.tokenStorageKey);
    this.userSignal.set(null);
    if (redirectToLogin) {
      this.router.navigate(['/login']);
    }
  }

  isAuthenticated(): boolean {
    if (environment.bypassAuth) {
      if (!this.userSignal()) {
        this.applyBypassSession();
      }
      return true;
    }

    const token = this.getToken();
    if (!token) {
      return false;
    }
    const decoded = this.decodeToken(token);
    if (decoded?.exp && decoded.exp * 1000 < Date.now()) {
      this.logout();
      return false;
    }
    this.userSignal.set(decoded);
    return true;
  }

  getToken(): string | null {
    if (environment.bypassAuth) {
      return this.bypassToken;
    }
    return localStorage.getItem(this.tokenStorageKey);
  }

  private restoreSession() {
    if (environment.bypassAuth) {
      this.applyBypassSession();
      return;
    }
    const token = this.getToken();
    if (!token) {
      return;
    }
    const decoded = this.decodeToken(token);
    if (decoded?.exp && decoded.exp * 1000 < Date.now()) {
      this.logout();
      return;
    }
    this.userSignal.set(decoded);
  }

  private decodeToken(token: string): DecodedToken | null {
    if (environment.bypassAuth && token === this.bypassToken) {
      return this.bypassUser;
    }
    try {
      return jwtDecode<DecodedToken>(token);
    } catch {
      return null;
    }
  }

  private applyBypassSession() {
    localStorage.setItem(this.tokenStorageKey, this.bypassToken);
    this.userSignal.set(this.bypassUser);
  }
}

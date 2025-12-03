import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, of } from 'rxjs';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiBaseUrl || 'http://localhost:3000/api';
    private tokenKey = 'auth_token';
    private userSubject = new BehaviorSubject<any>(null);
    public user$ = this.userSubject.asObservable();
    private readonly bypassUser = { id: 0, nome: 'Dev Bypass', email: 'dev@local' };

    constructor(private http: HttpClient, private router: Router) {
        this.loadUser();
        if (environment.bypassAuth && !this.userSubject.value) {
            this.applyBypassUser();
        }
    }

    private loadUser() {
        const token = localStorage.getItem(this.tokenKey);
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Check expiration if needed
                this.userSubject.next(decoded);
            } catch (e) {
                this.logout();
            }
        }
    }

    private applyBypassUser() {
        localStorage.setItem(this.tokenKey, '__bypass__');
        this.userSubject.next(this.bypassUser);
    }

    login(email: string, senha: string): Observable<any> {
        if (environment.bypassAuth) {
            this.applyBypassUser();
            return of({ token: '__bypass__', bypass: true });
        }
        return this.http.post<any>(`${this.apiUrl}/login`, { email, senha }).pipe(
            tap(response => {
                if (response.token) {
                    localStorage.setItem(this.tokenKey, response.token);
                    const decoded = jwtDecode(response.token);
                    this.userSubject.next(decoded);
                }
            })
        );
    }

    logout(redirect: boolean = true) {
        if (environment.bypassAuth) {
            this.applyBypassUser();
            return;
        }
        localStorage.removeItem(this.tokenKey);
        this.userSubject.next(null);
        if (redirect) {
            this.router.navigate(['/login']);
        }
    }

    getToken(): string | null {
        if (environment.bypassAuth) {
            return '__bypass__';
        }
        return localStorage.getItem(this.tokenKey);
    }

    isAuthenticated(): boolean {
        if (environment.bypassAuth) {
            return true;
        }
        return !!this.getToken();
    }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Laudo } from '../models/laudo.model';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class LaudoService {
    private apiUrl = `${environment.apiBaseUrl || 'http://localhost:3000/api'}/laudos`;

    constructor(private http: HttpClient, private authService: AuthService) { }

    private getHeaders(): HttpHeaders {
        const token = this.authService.getToken();
        if (!token) {
            return new HttpHeaders();
        }
        return new HttpHeaders({
            'Authorization': `Bearer ${token}`
        });
    }

    listAll(): Observable<Laudo[]> {
        return this.http.get<Laudo[]>(this.apiUrl, { headers: this.getHeaders() });
    }

    getById(id: number): Observable<Laudo> {
        return this.http.get<Laudo>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
    }

    create(laudo: Partial<Laudo>): Observable<Laudo> {
        return this.http.post<Laudo>(this.apiUrl, laudo, { headers: this.getHeaders() });
    }

    update(id: number, laudo: Partial<Laudo>): Observable<Laudo> {
        return this.http.put<Laudo>(`${this.apiUrl}/${id}`, laudo, { headers: this.getHeaders() });
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
    }

    uploadFotos(id: number, files: File[]): Observable<any> {
        const formData = new FormData();
        files.forEach(file => formData.append('fotos', file));
        return this.http.post(`${this.apiUrl}/${id}/fotos`, formData, { headers: this.getHeaders() });
    }
}

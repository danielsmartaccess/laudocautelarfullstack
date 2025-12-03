import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Laudo, LaudoDraft } from '../models/laudo.model';

/**
 * Camada de acesso HTTP para os endpoints de laudos (Trabalho 1).
 * Mantém todas as chamadas REST centralizadas, facilitando testes e reaproveito.
 */
@Injectable({ providedIn: 'root' })
export class LaudoService {
  private readonly baseUrl = `${environment.apiBaseUrl}/laudos`;

  constructor(private http: HttpClient) { }

  listAll(filters?: {
    query?: string;
    status?: string;
    inspetor?: string;
    dataInicio?: string;
    dataFim?: string;
    ipaMin?: number;
    ipaMax?: number;
  }): Observable<Laudo[]> {
    let params = new HttpParams();

    if (filters?.query) {
      params = params.set('q', filters.query);
    }
    if (filters?.status) {
      params = params.set('status', filters.status);
    }
    if (filters?.inspetor) {
      params = params.set('inspetor', filters.inspetor);
    }
    if (filters?.dataInicio) {
      params = params.set('dataInicio', filters.dataInicio);
    }
    if (filters?.dataFim) {
      params = params.set('dataFim', filters.dataFim);
    }
    if (filters?.ipaMin !== undefined) {
      params = params.set('ipaMin', filters.ipaMin.toString());
    }
    if (filters?.ipaMax !== undefined) {
      params = params.set('ipaMax', filters.ipaMax.toString());
    }

    return this.http.get<Laudo[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<Laudo> {
    return this.http.get<Laudo>(`${this.baseUrl}/${id}`);
  }

  create(payload: LaudoDraft): Observable<Laudo> {
    return this.http.post<Laudo>(this.baseUrl, payload);
  }

  update(id: number, payload: LaudoDraft): Observable<Laudo> {
    return this.http.put<Laudo>(`${this.baseUrl}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  uploadPhotos(id: number, files: File[]): Observable<any> {
    const formData = new FormData();
    files.forEach((file) => formData.append('fotos', file));
    return this.http.post(`${this.baseUrl}/${id}/fotos`, formData);
  }
}

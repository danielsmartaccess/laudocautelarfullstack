import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

/**
 * Interceptor global para tratar erros HTTP e exibir feedback amigável.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notifier = inject(NotificationService);
  const auth = inject(AuthService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        notifier.error('Sessão expirada. Faça login novamente.');
        auth.logout();
      } else if (err.status === 0) {
        notifier.error('Servidor da API fora do ar.');
      } else {
        notifier.error(err.error?.error || 'Erro ao comunicar com a API.');
      }
      return throwError(() => err);
    })
  );
};

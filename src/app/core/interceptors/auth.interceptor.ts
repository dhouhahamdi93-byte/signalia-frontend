import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  // On ajoute le header Authorization uniquement si un token existe.
  // On ne modifie pas la requête de login si elle n'a pas de token.
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((error) => {
      // 401 = non authentifié / token invalide -> retour au login.
      if (error.status === 401) {
        authService.logout();
        router.navigate(['/login'], {
          queryParams: { reason: 'session' }
        });
      }

      // 403 = authentifié mais pas autorisé. On laisse le composant afficher un message.
      return throwError(() => error);
    })
  );
};

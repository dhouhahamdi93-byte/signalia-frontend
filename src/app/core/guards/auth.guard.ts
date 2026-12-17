import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Si l'utilisateur est connecté, on autorise l'accès.
  if (authService.isLoggedIn()) {
    return true;
  }

  // Sinon, on redirige vers la page de login.
  return router.createUrlTree(['/login']);
};

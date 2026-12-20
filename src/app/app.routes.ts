import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage)
  },
  {
    path: 'signalements',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/signalements/signalements.page').then((m) => m.SignalementsPage)
  },
  {
    path: 'signalements/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/signalement-detail/signalement-detail.page').then((m) => m.SignalementDetailPage)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.page').then((m) => m.DashboardPage)
  },
  // Par défaut, on envoie vers la liste (le guard redirigera vers /login si besoin).
  { path: '', pathMatch: 'full', redirectTo: 'signalements' },
  // Toute route inconnue renvoie vers la liste.
  { path: '**', redirectTo: 'signalements' }
];

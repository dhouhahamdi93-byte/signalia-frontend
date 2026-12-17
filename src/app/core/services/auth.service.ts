import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, User } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'signal_ia_token';
  private readonly userKey = 'signal_ia_user';

  constructor(private http: HttpClient) {}

  // Appelle l'API de connexion. Le corps doit contenir { email, motDePasse }.
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/api/auth/login`, credentials).pipe(
      tap((response) => {
        // La réponse renvoie le token à la racine.
        if (response.token) {
          localStorage.setItem(this.tokenKey, response.token);
        }

        // Les infos utilisateur sont dans "utilisateur" (contrat API).
        const user = this.extractUser(response, credentials.email);
        localStorage.setItem(this.userKey, JSON.stringify(user));
      })
    );
  }

  // Supprime les informations de connexion.
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getUser(): User | null {
    const raw = localStorage.getItem(this.userKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  getRole(): string | null {
    return this.getUser()?.role ?? null;
  }

  // Construit l'objet utilisateur à partir de la réponse API.
  private extractUser(response: LoginResponse, email: string): User {
    const utilisateur = response.utilisateur;
    return {
      id: utilisateur?.id,
      nom: utilisateur?.nom,
      email: utilisateur?.email ?? email,
      role: utilisateur?.role
    };
  }
}

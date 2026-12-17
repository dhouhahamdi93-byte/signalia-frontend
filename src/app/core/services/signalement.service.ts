import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Signalement } from '../models/signalement.model';

@Injectable({ providedIn: 'root' })
export class SignalementService {
  private readonly baseUrl = `${environment.apiUrl}/api/signalements`;

  constructor(private http: HttpClient) {}

  // Récupère la liste des signalements.
  getAll(): Observable<Signalement[]> {
    return this.http.get<Signalement[]>(this.baseUrl);
  }

  // Récupère le détail d'un signalement.
  getById(id: string): Observable<Signalement> {
    return this.http.get<Signalement>(`${this.baseUrl}/${id}`);
  }

  // Envoie la décision (accepté/rejeté) avec une justification obligatoire.
  traiter(id: string, statut: 'accepte' | 'rejete', justification: string): Observable<Signalement> {
    return this.http.put<Signalement>(`${this.baseUrl}/${id}`, { statut, justification });
  }
}

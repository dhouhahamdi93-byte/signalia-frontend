import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Statistiques } from '../models/stats.model';

@Injectable({ providedIn: 'root' })
export class StatsService {
  private readonly baseUrl = `${environment.apiUrl}/api/stats`;

  constructor(private http: HttpClient) {}

  // Récupère les statistiques (le token Bearer est ajouté par l'intercepteur).
  getStats(): Observable<Statistiques> {
    return this.http.get<Statistiques>(this.baseUrl);
  }
}

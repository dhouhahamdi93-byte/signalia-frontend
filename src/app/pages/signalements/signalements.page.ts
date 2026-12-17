import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SignalementService } from '../../core/services/signalement.service';
import { AuthService } from '../../core/services/auth.service';
import { Signalement } from '../../core/models/signalement.model';

@Component({
  selector: 'app-signalements',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './signalements.page.html',
  styleUrl: './signalements.page.css'
})
export class SignalementsPage implements OnInit {
  private signalementService = inject(SignalementService);
  private authService = inject(AuthService);
  private router = inject(Router);

  signalements: Signalement[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadSignalements();
  }

  loadSignalements(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.signalementService.getAll().subscribe({
      next: (data) => {
        this.signalements = Array.isArray(data) ? data : [];
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        if (error.status === 403) {
          this.errorMessage = "Accès refusé : vous n'avez pas les droits nécessaires pour consulter les signalements.";
        } else if (error.status === 0) {
          this.errorMessage = "Impossible de contacter le serveur. Vérifiez que l'API est démarrée.";
        } else {
          this.errorMessage = 'Impossible de charger les signalements.';
        }
      }
    });
  }

  // Affiche les 6 derniers caractères de l'identifiant MongoDB.
  getIdCourt(s: Signalement): string {
    return s._id ? s._id.slice(-6) : '-';
  }

  // Aperçu du contenu (tronqué) pour la liste.
  getApercuContenu(s: Signalement): string {
    const contenu = s.contenu || '';
    return contenu.length > 60 ? contenu.slice(0, 60) + '…' : contenu;
  }

  // Libellé lisible du statut.
  getStatutLabel(s: Signalement): string {
    switch (s.statut) {
      case 'en_attente':
        return 'En attente';
      case 'accepte':
        return 'Accepté';
      case 'rejete':
        return 'Rejeté';
      default:
        return s.statut || 'Inconnu';
    }
  }

  // Classe CSS selon le statut (couleur du badge).
  getStatutClass(s: Signalement): string {
    switch (s.statut) {
      case 'en_attente':
        return 'badge badge-pending';
      case 'accepte':
        return 'badge badge-accepted';
      case 'rejete':
        return 'badge badge-rejected';
      default:
        return 'badge badge-default';
    }
  }

  // Formate la date si elle existe.
  getDate(s: Signalement): string {
    if (!s.createdAt) return '-';
    const date = new Date(s.createdAt);
    if (Number.isNaN(date.getTime())) return s.createdAt;
    return date.toLocaleString('fr-FR');
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}

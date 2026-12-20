import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StatsService } from '../../core/services/stats.service';
import { Statistiques } from '../../core/models/stats.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.css'
})
export class DashboardPage implements OnInit {
  private statsService = inject(StatsService);

  stats: Statistiques | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.statsService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        if (error.status === 403) {
          this.errorMessage =
            "Accès refusé : vous n'avez pas les droits nécessaires pour consulter les statistiques.";
        } else if (error.status === 0) {
          this.errorMessage = "Impossible de contacter le serveur. Vérifiez que l'API est démarrée.";
        } else {
          this.errorMessage = 'Impossible de charger les statistiques.';
        }
      }
    });
  }

  // Valeur d'un compteur, même si l'API renvoie une clé absente.
  nombre(valeur: number | null | undefined): number {
    return valeur ?? 0;
  }

  // Le temps moyen est null tant qu'aucun signalement n'a été traité.
  hasTempsMoyen(): boolean {
    const temps = this.stats?.tempsMoyenTraitementMinutes;
    return temps !== null && temps !== undefined;
  }

  // Libellé français, avec virgule décimale et suffixe "min".
  get tempsMoyenLabel(): string {
    if (!this.hasTempsMoyen()) {
      return 'Aucun signalement traité';
    }
    const temps = this.stats!.tempsMoyenTraitementMinutes!;
    return `${temps.toLocaleString('fr-FR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })} min`;
  }

  hasMotifs(): boolean {
    return Object.keys(this.stats?.parMotif ?? {}).length > 0;
  }

  // Largeur relative au motif le plus fréquent (barres CSS, sans librairie).
  getBarWidth(count: number): number {
    const valeurs = Object.values(this.stats?.parMotif ?? {});
    const max = valeurs.length > 0 ? Math.max(...valeurs) : 0;
    return max > 0 ? Math.round((count / max) * 100) : 0;
  }
}

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SignalementService } from '../../core/services/signalement.service';
import { Signalement } from '../../core/models/signalement.model';

@Component({
  selector: 'app-signalement-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './signalement-detail.page.html',
  styleUrl: './signalement-detail.page.css'
})
export class SignalementDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private signalementService = inject(SignalementService);

  signalement: Signalement | null = null;
  isLoading = true;
  isSubmitting = false;
  errorMessage = '';
  actionError = '';
  actionSuccess = '';

  // La justification est obligatoire pour accepter OU rejeter.
  decisionForm = this.fb.group({
    justification: ['', [Validators.required, Validators.minLength(5)]]
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.errorMessage = 'Identifiant de signalement manquant.';
      this.isLoading = false;
      return;
    }
    this.loadSignalement(id);
  }

  loadSignalement(id: string): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.signalementService.getById(id).subscribe({
      next: (data) => {
        this.signalement = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        if (error.status === 403) {
          this.errorMessage = "Accès refusé : vous n'avez pas les droits nécessaires pour voir ce signalement.";
        } else if (error.status === 404) {
          this.errorMessage = "Ce signalement est introuvable.";
        } else if (error.status === 0) {
          this.errorMessage = "Impossible de contacter le serveur. Vérifiez que l'API est démarrée.";
        } else {
          this.errorMessage = 'Impossible de charger le détail du signalement.';
        }
      }
    });
  }

  get justification() {
    return this.decisionForm.get('justification');
  }

  accepter(): void {
    this.submitDecision('accepte');
  }

  rejeter(): void {
    this.submitDecision('rejete');
  }

  private submitDecision(statut: 'accepte' | 'rejete'): void {
    this.actionError = '';
    this.actionSuccess = '';

    if (!this.signalement) return;

    // La justification doit être remplie avant d'envoyer la décision.
    if (this.decisionForm.invalid) {
      this.decisionForm.markAllAsTouched();
      return;
    }

    const justification = this.decisionForm.getRawValue().justification ?? '';
    const id = this.signalement._id;
    this.isSubmitting = true;

    // Le contrat API attend PUT /api/signalements/:id avec { statut, justification }.
    this.signalementService.traiter(id, statut, justification).subscribe({
      next: (updated) => {
        this.isSubmitting = false;
        // On met à jour l'affichage avec la réponse de l'API (ou localement si vide).
        this.signalement = updated ?? { ...this.signalement!, statut, justification };
        this.actionSuccess =
          statut === 'accepte'
            ? 'Le signalement a été accepté.'
            : 'Le signalement a été rejeté.';
      },
      error: (error) => {
        this.isSubmitting = false;
        const apiMessage = error?.error?.message;
        if (typeof apiMessage === 'string' && apiMessage.trim().length > 0) {
          this.actionError = apiMessage;
        } else if (error.status === 403) {
          this.actionError = "Action refusée : vous n'avez pas les droits nécessaires pour effectuer cette action.";
        } else if (error.status === 400) {
          this.actionError = "La demande est invalide. Vérifiez que la justification est bien renseignée.";
        } else if (error.status === 0) {
          this.actionError = "Impossible de contacter le serveur.";
        } else {
          this.actionError = "Une erreur est survenue lors de l'enregistrement de la décision.";
        }
      }
    });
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
  getDate(value?: string | null): string {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString('fr-FR');
  }
}

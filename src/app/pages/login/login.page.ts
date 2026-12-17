import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.page.html',
  styleUrl: './login.page.css'
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Message affiché en cas d'erreur (mauvais identifiants, serveur, etc.)
  errorMessage = '';
  // Indique si une requête est en cours (pour désactiver le bouton)
  isSubmitting = false;

  // Formulaire réactif : les noms doivent correspondre au contrat API.
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', [Validators.required, Validators.minLength(4)]]
  });

  constructor() {
    // Si l'intercepteur a renvoyé ici après un 401, on affiche un message.
    const reason = this.route.snapshot.queryParamMap.get('reason');
    if (reason === 'session') {
      this.errorMessage = 'Votre session a expiré. Veuillez vous reconnecter.';
    }
  }

  onSubmit(): void {
    this.errorMessage = '';

    // On marque les champs comme touchés pour afficher les erreurs.
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const { email, motDePasse } = this.form.getRawValue();

    // Envoi du corps attendu par l'API : { email, motDePasse }.
    this.authService.login({ email: email ?? '', motDePasse: motDePasse ?? '' }).subscribe({
      next: () => {
        this.isSubmitting = false;
        // Redirection vers la liste des signalements après connexion.
        this.router.navigate(['/signalements']);
      },
      error: (error) => {
        this.isSubmitting = false;
        // On affiche d'abord le message renvoyé par l'API s'il existe.
        const apiMessage = error?.error?.message;
        if (typeof apiMessage === 'string' && apiMessage.trim().length > 0) {
          this.errorMessage = apiMessage;
        } else if (error.status === 401) {
          this.errorMessage = 'Email ou mot de passe incorrect.';
        } else if (error.status === 0) {
          this.errorMessage = "Impossible de contacter le serveur. Vérifiez que l'API est démarrée.";
        } else {
          this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
        }
      }
    });
  }

  // Petits getters pratiques pour le template.
  get email() {
    return this.form.get('email');
  }

  get motDePasse() {
    return this.form.get('motDePasse');
  }
}

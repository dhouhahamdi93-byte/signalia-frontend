export type StatutSignalement = 'en_attente' | 'accepte' | 'rejete';

// Modèle d'un signalement, aligné sur le contrat réel de l'API (MongoDB).
export interface Signalement {
  _id: string;
  contenu: string;
  motif: string;
  statut: StatutSignalement | string;
  justification?: string;
  traitePar?: string | { _id?: string; nom?: string; email?: string } | null;
  dateTraitement?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

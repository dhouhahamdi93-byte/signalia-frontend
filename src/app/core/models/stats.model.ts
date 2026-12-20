// Forme exacte de la réponse de GET /api/stats.
export interface Statistiques {
  total: number;
  parStatut: {
    en_attente: number;
    accepte: number;
    rejete: number;
  };
  parMotif: Record<string, number>;
  // Peut être null quand aucun signalement n'a encore été traité.
  tempsMoyenTraitementMinutes: number | null;
}

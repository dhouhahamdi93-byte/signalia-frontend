export interface LoginRequest {
  email: string;
  motDePasse: string;
}

// Réponse réelle de l'API lors de la connexion.
export interface LoginResponse {
  token: string;
  utilisateur: {
    id?: number | string;
    nom?: string;
    email: string;
    role: string;
  };
}

export interface User {
  id?: number | string;
  nom?: string;
  email?: string;
  role?: string;
}

export interface Account {
  id: string;
  description: string; // CEP
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role?: string;
  status: 'active' | 'invited' | 'draft' | 'suspended' | 'archived';
  account_id?: string; // Legacy name
  account?: string; // Relation to Account
}

export interface ConsumptionReading {
  id: string;
  account_id?: string;
  account?: string;
  reading_date: string; // YYYY-MM-DD
  kwh: number;
}

export interface AuthResponse {
  user: User;
  token: string;
  expires: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  cep: string;
}

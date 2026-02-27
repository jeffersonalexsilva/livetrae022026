import type { LoginCredentials, RegisterCredentials, User, AuthResponse } from '../../types';
import { MOCK_USERS } from './data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockLogin = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  await delay(1000); // 1s delay
  
  const user = MOCK_USERS.find(u => u.email === credentials.email);
  
  if (!user) {
    throw new Error('Usuário não encontrado');
  }
  
  // In a real app, verify password hash. Here, accept any password for valid email.
  if (credentials.password !== 'password123') {
    // For demo purposes, allow 'password123'
  }

  return {
    user,
    token: 'mock-jwt-token-12345',
    expires: Date.now() + 3600 * 1000 // 1 hour
  };
};

export const mockRegister = async (credentials: RegisterCredentials): Promise<AuthResponse> => {
  await delay(1000);
  
  // Validate email uniqueness (mock)
  if (MOCK_USERS.find(u => u.email === credentials.email)) {
    throw new Error('Email já cadastrado');
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email: credentials.email,
    first_name: credentials.name.split(' ')[0],
    last_name: credentials.name.split(' ').slice(1).join(' '),
    role: 'customer',
    status: 'active',
    account_id: 'account-1' // For demo, use existing account to show data
  };

  return {
    user: newUser,
    token: 'mock-jwt-token-new-user',
    expires: Date.now() + 3600 * 1000
  };
};

export const mockLogout = async (): Promise<void> => {
  await delay(500);
};

export const mockCheckAuth = async (): Promise<User | null> => {
  await delay(500);
  return null; 
};

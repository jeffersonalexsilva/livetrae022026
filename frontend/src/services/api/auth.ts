import axios from 'axios';
import type { LoginCredentials, AuthResponse, RegisterCredentials, User } from '../../types';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const apiLogin = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const apiLogout = async (): Promise<void> => {
  await api.post('/auth/logout');
};

export const apiRegister = async (credentials: RegisterCredentials): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', credentials);
  return response.data;
};

export const apiCheckAuth = async (): Promise<User | null> => {
  // In a real implementation with HttpOnly cookies, we might call an endpoint like /auth/me
  // For now, assuming token is returned in login and stored in state/localStorage if needed, 
  // or just returning null as the backend doesn't support session persistence check yet without token.
  return null;
};

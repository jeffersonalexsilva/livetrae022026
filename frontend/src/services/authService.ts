import axios from 'axios';
import type { LoginCredentials, AuthResponse, User, RegisterCredentials } from '../types';
import { mockLogin, mockLogout, mockCheckAuth, mockRegister } from './mock/auth';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  if (USE_MOCK) {
    return mockLogin(credentials);
  }
  
  try {
    const response = await api.post('/auth/login', credentials);
    // Store token if needed (for header auth)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Erro ao realizar login');
  }
};

export const register = async (credentials: RegisterCredentials): Promise<AuthResponse> => {
  if (USE_MOCK) {
    return mockRegister(credentials);
  }

  try {
    const response = await api.post('/auth/register', credentials);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Erro ao realizar cadastro');
  }
};

export const logout = async (): Promise<void> => {
  if (USE_MOCK) {
    return mockLogout();
  }
  
  try {
    await api.post('/auth/logout');
    localStorage.removeItem('token');
  } catch (error: any) {
    console.error('Logout error', error);
  }
};

export const checkAuth = async (): Promise<User | null> => {
  if (USE_MOCK) {
    return mockCheckAuth();
  }
  // Implement real check logic if endpoint exists
  return null;
};

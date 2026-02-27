import axios from 'axios';
import type { ConsumptionReading } from '../../types';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const apiGetConsumption = async (accountId: string, days: number): Promise<ConsumptionReading[]> => {
  // Need to inject token here if we are not using cookies for everything or if we are storing token in redux
  // For simplicity, let's assume we get the token from localStorage or pass it as argument.
  // But standard is usually interceptors.
  
  // Quick fix: get token from Redux store via localStorage if persisted, or just from window (not recommended but works for quick POC)
  // Better: use an interceptor in a central api configuration file.
  
  // For this phase, let's grab from localStorage if we decide to store it there, 
  // OR we can pass the token as an argument.
  
  // Let's assume the token is in the Authorization header.
  // We need to access the store state. Since we can't easily import store here due to cycles,
  // we will trust the caller to handle auth or setup an interceptor.
  
  // Temporary: Retrieve token from wherever we stored it. 
  // In `authSlice`, we just stored it in Redux state. Ideally we should persist it.
  // Let's modify `authSlice` to persist to localStorage for now.
  const token = localStorage.getItem('token');

  const response = await api.get(`/consumption/${accountId}`, {
    params: { days },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

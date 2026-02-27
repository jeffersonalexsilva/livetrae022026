import axios from 'axios';
import type { ConsumptionReading } from '../types';
import { mockGetConsumption } from './mock/consumption';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const getConsumption = async (accountId: string, days: number): Promise<ConsumptionReading[]> => {
  if (USE_MOCK) {
    return mockGetConsumption(accountId, days);
  }
  
  try {
    const token = localStorage.getItem('token');
    const response = await api.get(`/consumption/${accountId}`, {
      params: { days },
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || 'Erro ao buscar dados de consumo');
  }
};

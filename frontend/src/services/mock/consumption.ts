import type { ConsumptionReading } from '../../types';
import { MOCK_CONSUMPTION } from './data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockGetConsumption = async (accountId: string, days: number = 30): Promise<ConsumptionReading[]> => {
  await delay(800);
  
  const allData = MOCK_CONSUMPTION[accountId] || [];
  
  // Filter by date
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  return allData.filter(reading => new Date(reading.reading_date) >= cutoffDate);
};

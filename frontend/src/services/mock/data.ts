import type { ConsumptionReading, User, Account } from '../../types';

// Mock Users
export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    email: 'cliente@exemplo.com',
    first_name: 'Cliente',
    last_name: 'Exemplo',
    role: 'customer',
    status: 'active',
    account_id: 'account-1'
  },
  {
    id: 'admin-1',
    email: 'admin@exemplo.com',
    first_name: 'Admin',
    last_name: 'User',
    role: 'admin',
    status: 'active',
    account_id: 'account-admin'
  }
];

// Mock Accounts
export const MOCK_ACCOUNTS: Account[] = [
  {
    id: 'account-1',
    description: '12345-678', // CEP
    created_at: '2023-01-01T00:00:00Z'
  }
];

// Helper to generate consumption data
const generateConsumptionData = (accountId: string, days: number = 90): ConsumptionReading[] => {
  const data: ConsumptionReading[] = [];
  const today = new Date();
  
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Random KWh between 10 and 50
    const kwh = Math.floor(Math.random() * (50 - 10 + 1)) + 10;
    
    data.push({
      id: `reading-${accountId}-${i}`,
      account_id: accountId,
      reading_date: date.toISOString().split('T')[0],
      kwh
    });
  }
  
  return data.sort((a, b) => new Date(a.reading_date).getTime() - new Date(b.reading_date).getTime());
};

export const MOCK_CONSUMPTION: Record<string, ConsumptionReading[]> = {
  'account-1': generateConsumptionData('account-1')
};

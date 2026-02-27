export interface Account {
  id: string;
  description: string;
  date_created?: string;
  date_updated?: string;
}

export interface ConsumptionReading {
  id: string;
  account: string | Account;
  reading_date: string;
  kwh: number;
  date_created?: string;
  date_updated?: string;
}

export interface DirectusUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  password?: string;
  role?: string;
  status: string;
  account?: string | Account; // Custom field relation
}

export interface Schema {
  account: Account[];
  consumption_reading: ConsumptionReading[];
  directus_users: DirectusUser[];
}

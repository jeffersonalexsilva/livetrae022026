import { Request, Response } from 'express';
import { createDirectus, rest, staticToken, readItems } from '@directus/sdk';
import { Schema } from '../types/schema';

// Helper to create a client with the user's token
const getUserClient = (token: string) => {
  const directusUrl = process.env.DIRECTUS_URL || 'https://traetest.interagencia.com.br';
  return createDirectus<Schema>(directusUrl)
    .with(rest())
    .with(staticToken(token));
};

export const getConsumptionController = async (req: Request, res: Response): Promise<void> => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      res.status(401).json({ message: 'Token não fornecido' });
      return;
    }

    const { accountId } = req.params;
    const { days } = req.query;
    
    const client = getUserClient(token);
    
    // Calculate date filter
    const daysNum = parseInt(days as string) || 30;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysNum);
    const dateStr = cutoffDate.toISOString().split('T')[0];

    const readings = await client.request(
      readItems('consumption_reading', {
        filter: {
          account: {
            _eq: accountId
          },
          reading_date: {
            _gte: dateStr
          } as any
        },
        sort: ['reading_date'],
        limit: -1
      })
    );

    res.json(readings);
  } catch (error: any) {
    console.error('Consumption error:', error);
    res.status(500).json({ message: 'Erro ao buscar dados de consumo' });
  }
};

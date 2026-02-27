import { createDirectus, rest, authentication, staticToken } from '@directus/sdk';
import { Schema } from '../types/schema';
import dotenv from 'dotenv';

dotenv.config();

const directusUrl = process.env.DIRECTUS_URL || 'https://traetest.interagencia.com.br';

export const directus = createDirectus<Schema>(directusUrl)
  .with(rest())
  .with(authentication());

export const directusAsUser = (token: string) =>
  createDirectus<Schema>(directusUrl)
    .with(rest())
    .with(staticToken(token));

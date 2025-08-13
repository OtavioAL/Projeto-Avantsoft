import { api } from '@/services/api';
import { PropsDeleteClient } from './types';

export default async function deleteClient({ id }: PropsDeleteClient) {
  const data = { id };
  return data;
}

import { api } from '@/services/api';
import { PostClientProps } from './types';

export default async function postClient(cliente: PostClientProps) {
  const data = { ...cliente, id: String(Math.floor(Math.random() * 1000)), sales: [] };

  return data;
}

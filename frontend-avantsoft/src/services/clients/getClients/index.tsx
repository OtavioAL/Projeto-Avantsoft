import { REACT_QUERY_KEYS } from '@/const';
import { ClientsResponse } from '@/interface/clients';
import { api } from '@/services/api';
import { useQuery } from '@tanstack/react-query';

export async function getClients() {
  const { data } = await api.get<ClientsResponse['data']>('/data');

  return data;
}

export default function useGetClients() {
  return useQuery({
    queryKey: [REACT_QUERY_KEYS.clients.GetClients],
    queryFn: getClients,
  });
}

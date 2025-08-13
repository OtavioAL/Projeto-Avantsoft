import { ClientNormalize, ClientsResponse } from '@/interface/clients';

export function normalizeClient(
  raw: ClientsResponse['data']['clientes'][0]
): ClientNormalize | null {
  if (!raw?.info) return null;

  return {
    id: `${new Date().getTime().toString()} - ${raw.info?.nomeCompleto}`,
    name: raw.info?.nomeCompleto || '',
    email: raw.info?.detalhes?.email || '',
    date: raw.info?.detalhes?.nascimento || '',
    sales: raw.estatisticas?.vendas || [],
  };
}

export function normalizeClientList(apiResponse: ClientsResponse['data']): ClientNormalize[] {
  console.log('normalizeClientList', apiResponse);
  const clients = apiResponse?.clientes || [];

  const map = new Map();
  clients.forEach((client) => {
    const formated = normalizeClient(client);
    if (formated?.email && !map.has(formated.email)) {
      map.set(formated.email, formated);
    }
  });

  return Array.from(map.values());
}

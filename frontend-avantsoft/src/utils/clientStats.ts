import { ClientNormalize } from '@/interface/clients';

type Sale = { data: string; valor: number };
type Sales = Sale[];

export function getTotalSales(sales: Sales): number {
  return sales.reduce((sum, sale) => sum + sale.valor, 0);
}

export function getAverageSaleValue(sales: Sales): number {
  if (sales.length === 0) return 0;
  return Number((getTotalSales(sales) / sales.length).toFixed(2));
}

export function getPurchaseFrequency(sales: Sales): number {
  return sales.length;
}

export function getTopClients(clients: ClientNormalize[]): {
  topByTotalSales: ClientNormalize;
  topByAverageSale: ClientNormalize;
  topByPurchaseFrequency: ClientNormalize;
} | null {
  if (!clients?.length) return null;

  let topByTotalSales = clients[0];
  let topByAverageSale = clients[0];
  let topByPurchaseFrequency = clients[0];

  clients.forEach((client) => {
    const currentSales = client.sales;

    if (getTotalSales(currentSales) > getTotalSales(topByTotalSales?.sales)) {
      topByTotalSales = client;
    }

    if (getAverageSaleValue(currentSales) > getAverageSaleValue(topByAverageSale?.sales)) {
      topByAverageSale = client;
    }

    if (getPurchaseFrequency(currentSales) > getPurchaseFrequency(topByPurchaseFrequency?.sales)) {
      topByPurchaseFrequency = client;
    }
  });

  return {
    topByTotalSales,
    topByAverageSale,
    topByPurchaseFrequency,
  };
}

export function aggregateSalesByDay(clients: ClientNormalize[]) {
  const map = new Map<string, number>();

  for (const client of clients) {
    for (const sale of client.sales) {
      const day = (sale.data ?? '').slice(0, 10);
      if (!day) continue;
      map.set(day, (map.get(day) || 0) + (Number(sale.valor) || 0));
    }
  }

  return [...map.entries()]
    .map(([day, total]) => ({ day, total }))
    .sort((a, b) => a.day.localeCompare(b.day));
}

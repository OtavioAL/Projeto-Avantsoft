import React, { useMemo } from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { Card, CardContent, CardHeader } from '@mui/material';
import { ClientNormalize } from '@/interface/clients';
import { aggregateSalesByDay } from '@/utils/clientStats';

type Props = {
  clients: ClientNormalize[];
};

export function SalesByDayChart({ clients }: Props) {
  const salesByDay = useMemo(() => aggregateSalesByDay(clients), [clients]);
  const xLabels = salesByDay.map((sale) => sale.day);
  const yValues = salesByDay.map((sale) => sale.total);

  return (
    <Card variant="outlined">
      <CardHeader title="Total de vendas por dia" />
      <CardContent>
        <BarChart
          xAxis={[
            {
              data: xLabels,
              scaleType: 'band',
              label: 'Dia',
              valueFormatter: (v) => new Date(v).toLocaleDateString(),
            },
          ]}
          series={[{ data: yValues }]}
          height={300}
        />
      </CardContent>
    </Card>
  );
}

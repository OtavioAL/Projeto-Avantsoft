import { SalesByDayChart } from '@/components/SalesByDayChart';
import { useClientsContext } from '@/context/ClientsContext';
import { ClientNormalize } from '@/interface/clients';
import HighlightedClientsList from '@/modules/dashboard/components/HighlightedClientsList';
import { Box } from '@mui/material';
import React from 'react';

export const Container = () => {
  const { clientsList, topByAverageSale, topByPurchaseFrequency, topByTotalSales } =
    useClientsContext();

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        overflowY: 'auto',
        paddingBottom: '30px',
        marginBottom: '30px',
        gap: '20px',
      }}
    >
      <HighlightedClientsList
        clientsList={clientsList ?? []}
        topByAverageSale={topByAverageSale as ClientNormalize}
        topByPurchaseFrequency={topByPurchaseFrequency as ClientNormalize}
        topByTotalSales={topByTotalSales as ClientNormalize}
      />
      <SalesByDayChart clients={clientsList ?? []} />
    </Box>
  );
};

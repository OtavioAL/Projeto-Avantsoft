import { ClientCard } from '@/components/ClientCard';
import { ClientNormalize } from '@/interface/clients';
import { Box, Typography } from '@mui/material';
import React from 'react';

interface HighlightedClientsListProps {
  clientsList: ClientNormalize[];
  topByTotalSales: ClientNormalize;
  topByAverageSale: ClientNormalize;
  topByPurchaseFrequency: ClientNormalize;
}

export default function HighlightedClientsList({
  clientsList,
  topByAverageSale,
  topByPurchaseFrequency,
  topByTotalSales,
}: HighlightedClientsListProps) {
  if (!clientsList || clientsList.length === 0) {
    return <Typography>Carregando...</Typography>;
  }

  const highlightedClients = [
    { client: topByTotalSales, badge: 'Maior Volume' },
    { client: topByAverageSale, badge: 'Maior Média' },
    { client: topByPurchaseFrequency, badge: 'Maior Frequência' },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        overflowX: 'auto',
        paddingBottom: '10px',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '30px',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          gap: '10px',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}
      >
        {highlightedClients.map(
          ({ client, badge }) =>
            client?.name && (
              <ClientCard
                key={`${client?.id}-${client?.email}-${badge}`}
                client={client}
                badge={badge}
              />
            )
        )}
      </Box>
    </Box>
  );
}

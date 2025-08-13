import React from 'react';
import { useClientsContext } from '@/context/ClientsContext';
import { Box } from '@mui/material';
import ClientList from '../ClientsList';

export const Container = () => {
  const { clientsList, isLoadingClients } = useClientsContext();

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
      <ClientList clientsList={clientsList ?? []} isLoadingClients={isLoadingClients ?? false} />
    </Box>
  );
};

'use client';
import React, { useState } from 'react';
import { ClientNormalize } from '@/interface/clients';
import ClientsSkeleton from '@/modules/dashboard/components/ClientsList/ClientsSkeleton';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import RowTable from './RowTable';
import { AddClientModal } from '@/components/AddClientModal';
import { DeleteClientModal } from '@/components/DeleteClientModal';

interface ClientsListProps {
  clientsList: ClientNormalize[];
  isLoadingClients: boolean;
}

type ModalType = 'create' | 'delete' | null;

export default function ClientList({ clientsList, isLoadingClients }: ClientsListProps) {
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const [clientIdSelected, setClientIdSelected] = useState('');

  const onDeleteClient = (id: string) => {
    setClientIdSelected(id);
    setOpenModal('delete');
  };

  const openCreateModal = () => setOpenModal('create');

  const closeModal = () => {
    setOpenModal(null);
    setClientIdSelected('');
  };

  if (isLoadingClients) return <ClientsSkeleton />;

  return (
    <>
      <AddClientModal open={openModal === 'create'} onClose={closeModal} />
      <DeleteClientModal
        clientId={clientIdSelected}
        open={openModal === 'delete'}
        onClose={closeModal}
      />
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" sx={{ my: 4 }}>
          Clientes
        </Typography>
        <Button variant="contained" onClick={openCreateModal}>
          Adicionar cliente
        </Button>
      </Box>

      <Box
        sx={{
          width: '100%',
          overflow: 'auto',
          borderRadius: '10px',
        }}
      >
        {!clientsList?.length ? (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '1rem 2rem',
              background: '#ccc',
            }}
          >
            <Typography variant="body1">Nenhum cliente cadastrado</Typography>
          </Box>
        ) : (
          <Table>
            <TableHead
              sx={{
                background: '#10182826',
                whiteSpace: 'nowrap',

                tr: {
                  borderTopRightRadius: '0.5rem',
                  borderTopLeftRadius: '0.5rem',
                },
              }}
            >
              <TableRow>
                <TableCell></TableCell>
                <TableCell>Nome</TableCell>
                <TableCell>Email</TableCell>
                <TableCell align="center">Data de nasimento</TableCell>
                <TableCell align="center">Vendas</TableCell>
                <TableCell align="center">Média de venda</TableCell>
                <TableCell align="right">Frequência de compras</TableCell>
              </TableRow>
            </TableHead>

            <TableBody
              sx={{
                tr: {
                  background: '#1018280D',
                },
              }}
            >
              {clientsList?.map((client: ClientNormalize) => (
                <RowTable
                  key={`${client.id}-${client.email}`}
                  client={client}
                  onDeleteClient={onDeleteClient}
                />
              ))}
            </TableBody>
          </Table>
        )}
      </Box>
    </>
  );
}

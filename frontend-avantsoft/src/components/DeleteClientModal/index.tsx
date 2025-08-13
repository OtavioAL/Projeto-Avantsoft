import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
} from '@mui/material';
import { Button } from '../Button';
import { useClientsContext } from '@/context/ClientsContext';

type AddClientModalProps = {
  open: boolean;
  onClose: () => void;
  onDelete?: () => void;
  clientId: string;
};

export function DeleteClientModal({ open, onClose, onDelete, clientId }: AddClientModalProps) {
  const { deleteClient, isLoadingDeleteClient } = useClientsContext();

  async function onSubmit() {
    await deleteClient(clientId);
    onDelete?.();
    onClose();
  }

  function handleClose() {
    onClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Excluir cliente</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <Typography variant="body1">Tem certeza que deseja excluir o cliente?</Typography>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleClose}
          typeButton="outline"
          disabled={isLoadingDeleteClient}
          type="button"
        >
          Cancelar
        </Button>
        <Button
          onClick={onSubmit}
          typeButton="primary"
          type="submit"
          disabled={isLoadingDeleteClient}
        >
          {isLoadingDeleteClient ? 'Excluindo...' : 'Confirmar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

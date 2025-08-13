import * as React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Stack } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateClientForm, createClientSchema } from '@/validators/create-cliente';
import { Button } from '../Button';
import theme from '@/theme/theme';
import { useClientsContext } from '@/context/ClientsContext';

type AddClientModalProps = {
  open: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

export function AddClientModal({ open, onClose, onCreated }: AddClientModalProps) {
  const { createClient, isLoadingCreateClient } = useClientsContext();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = useForm<CreateClientForm>({
    resolver: zodResolver(createClientSchema),
    defaultValues: {
      name: '',
      email: '',
      date: '',
    },
  });

  async function onSubmit(data: CreateClientForm) {
    const clientFormatted = { ...data, id: String(Math.floor(Math.random() * 1000)), sales: [] };
    await createClient(clientFormatted);
    reset();
    onCreated?.();
    onClose();
  }

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Novo cliente</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            label="Nome completo"
            fullWidth
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
            sx={{
              backgroundColor: theme.palette.grey[100],
            }}
          />

          <TextField
            label="E-mail"
            type="email"
            fullWidth
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{
              backgroundColor: theme.palette.grey[100],
            }}
          />

          <TextField
            label="Data de nascimento"
            InputLabelProps={{ shrink: true }}
            type="date"
            fullWidth
            {...register('date')}
            error={!!errors.date}
            helperText={errors.date?.message}
            sx={{
              backgroundColor: theme.palette.grey[100],
            }}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleClose}
          typeButton="outline"
          disabled={isSubmitting || isLoadingCreateClient}
          type="button"
        >
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit(onSubmit)}
          typeButton="primary"
          type="submit"
          disabled={isSubmitting || isLoadingCreateClient || !isDirty || !isValid}
        >
          {isLoadingCreateClient || isSubmitting ? 'Salvando...' : 'Salvar'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

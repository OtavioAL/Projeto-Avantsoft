import { ClientNormalize } from '@/interface/clients';
import { getAverageSaleValue, getPurchaseFrequency, getTotalSales } from '@/utils/clientStats';
import { formatDateToPtBR } from '@/utils/formatDateToPtBR';
import { IconButton, TableCell, TableRow, Tooltip } from '@mui/material';
import React from 'react';
import DeleteIcon from '@mui/icons-material/Delete';

interface RowTableProps {
  client: ClientNormalize;
  onDeleteClient: (id: string) => void;
}

export default function RowTable({ client, onDeleteClient }: RowTableProps) {
  return (
    <TableRow key={client?.id}>
      <TableCell>
        <Tooltip title="Excluir cliente">
          <IconButton onClick={() => onDeleteClient(client.id)}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
      <TableCell>{client?.name}</TableCell>
      <TableCell>{client?.email}</TableCell>
      <TableCell align="center">{formatDateToPtBR(client?.date)}</TableCell>
      <TableCell align="center">{getTotalSales(client?.sales)}</TableCell>
      <TableCell align="center">{getAverageSaleValue(client?.sales)}</TableCell>
      <TableCell align="right">{getPurchaseFrequency(client?.sales)}</TableCell>
    </TableRow>
  );
}

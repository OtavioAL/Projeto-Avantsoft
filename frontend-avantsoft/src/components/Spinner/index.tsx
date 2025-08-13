import { Box, CircularProgress } from '@mui/material';
import React from 'react';

export default function Spinner() {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
      <CircularProgress size={48} thickness={4} />
    </Box>
  );
}

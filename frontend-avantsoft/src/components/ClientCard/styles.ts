import { styled } from '@mui/material';

interface MissingBadgeProps {
  backgroundColor?: string;
}

export const MissingBadge = styled('div', {
  shouldForwardProp: (prop) => prop !== 'backgroundColor',
})<MissingBadgeProps>(({ theme, backgroundColor }) => ({
  width: 48,
  height: 48,
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  background: backgroundColor || theme.palette.primary.main,
  color: '#fff',
}));

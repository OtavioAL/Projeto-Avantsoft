import { ClientNormalize } from '@/interface/clients';
import { getMissingLetterFromName } from '@/utils/stringHelpers';
import { Box, Card, Typography } from '@mui/material';
import { MissingBadge } from './styles';
import { getRandomColor } from '@/utils/getRandomColor';

interface PropsClientCard {
  client: ClientNormalize;
  badge?: string;
}

export function ClientCard({ client, badge }: PropsClientCard) {
  const missing = getMissingLetterFromName(client.name);
  const colorCard = getRandomColor();

  return (
    <Card
      key={`${client?.id}-${client?.name}`}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        p: 2,
        width: '300px',
        height: 'auto',
        minHeight: '200px',
        justifyContent: 'center',
        background: '#fff',
        borderRadius: '8px',
        position: 'relative',
        border: `1px solid ${colorCard}`,
      }}
    >
      {badge && (
        <Box
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            borderRadius: '50%',
            width: '70px',
            height: '70px',
            backgroundColor: getRandomColor(),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            p: 2,
          }}
        >
          <Typography
            sx={{
              color: '#fff',
              fontSize: '11px',
              fontWeight: 'bold',
            }}
          >
            {badge}
          </Typography>
        </Box>
      )}

      <MissingBadge backgroundColor={colorCard}>{missing}</MissingBadge>
      <Typography variant="subtitle1">{client?.name}</Typography>
      <Typography variant="body2" color="text.secondary">
        {client?.email}
      </Typography>
    </Card>
  );
}

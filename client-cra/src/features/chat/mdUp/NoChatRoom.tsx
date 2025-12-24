import { Paper, Stack, Typography } from '@mui/material';

import Loader from '@components/Loader';
import { Link } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';

interface Props {
  height?: string;
  isLoading?: boolean;
}

function NoChatRoom({ isLoading, height }: Props) {
  return (
    <Stack alignItems='center' justifyContent='center' width='100vw' height={height ?? '80vh'}>
      <Paper
        sx={{
          bgcolor: 'primary.dark',
          width: '20em',
          height: '10em',
        }}
      >
        <Stack alignItems='center' justifyContent='center' sx={{ p: 3 }} spacing={2}>
          <Typography sx={{ fontWeight: 700, textAlign: 'center', color: 'white' }}>
            {isLoading ? 'Loading chats' : 'No chat found'}
            <Typography textAlign='center' variant='body2' color='#ffffffcc'>
              {isLoading ? 'Fetching chat histories...' : 'Waiting for chats to drop here!'}
            </Typography>
          </Typography>

          {isLoading ? (
            <Loader centered />
          ) : (
            <Link href='/'>
              <BackButton color='info'>Home</BackButton>
            </Link>
          )}
        </Stack>
      </Paper>
    </Stack>
  );
}

export default NoChatRoom;

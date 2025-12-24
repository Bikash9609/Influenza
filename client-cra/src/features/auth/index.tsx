import { Box, Stack } from '@mui/material';

import { BlurrBg } from '@components/UI';

import LeftContent from './LeftContent';
import RightContent from './RightContent';

function AuthContainer() {
  return (
    <BlurrBg>
      <Stack justifyContent='space-between' direction='row' minHeight='100dvh'>
        <Box width='70%' sx={{ bgcolor: '#eef4f960' }}>
          <RightContent />
        </Box>
        <Stack alignItems='center' justifyContent='center' width='100%' sx={{ bgcolor: '#0055ff' }}>
          <LeftContent />
        </Stack>
      </Stack>
    </BlurrBg>
  );
}

export default AuthContainer;

import React from 'react';

import { Box, Skeleton, Stack, Typography } from '@mui/material';

function ProjectBidsSkeleton() {
  return (
    <Box sx={{ bgcolor: 'background.paper', p: 3 }}>
      <Stack direction='row' alignItems='center' justifyContent='space-between' sx={{ mb: 3 }}>
        <Typography variant='h4' fontSize='1.8rem' fontWeight={700}>
          Bids
        </Typography>
      </Stack>

      <Stack spacing={2} direction='column'>
        <Skeleton width='100%' height='6em' />
        <Skeleton width='100%' height='6em' />
        <Skeleton width='100%' height='6em' />
      </Stack>
    </Box>
  );
}

export default ProjectBidsSkeleton;

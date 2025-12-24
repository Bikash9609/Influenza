import React from 'react';

import { Box, Skeleton, Stack, Typography } from '@mui/material';

function AddBidSkeleton() {
  return (
    <Stack
      sx={{
        p: 3,
        bgcolor: 'white',
      }}
      id='add-bid-form'
    >
      <Typography variant='body1' sx={{ fontWeight: 600, fontSize: '1.5rem' }}>
        Add Your Bid
      </Typography>

      <Box py={2}>
        <Skeleton variant='rectangular' width='100%' height='10em' />
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          spacing={2}
          mt={2}
        >
          <Skeleton variant='rectangular' width='100%' height='3.5em' />
          <Skeleton variant='rectangular' width='100%' height='3.5em' />
        </Stack>
        <Stack direction='row' alignItems='center' justifyContent='flex-end' mt={2}>
          <Skeleton variant='rectangular' width='15em' height='3.5em' />
        </Stack>
      </Box>
    </Stack>
  );
}

export default AddBidSkeleton;

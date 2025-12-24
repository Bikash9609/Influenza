import React from 'react';

import { Skeleton, Stack } from '@mui/material';

function ProjectBidsSkeleton() {
  return (
    <Stack spacing={2}>
      <Stack direction='row' alignItems='center' justifyContent='space-between' sx={{ mt: 2 }}>
        <Skeleton width='40%' height='3em' />
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='flex-end'
          sx={{ width: '100%' }}
          spacing={2}
        >
          <Skeleton width='30%' height='3em' />
          <Skeleton width='20%' height='3em' />
        </Stack>
      </Stack>
      {Array.from(Array(5)).map((_, index) => (
        <Skeleton key={`${index}-skeleton-item`} width='100%' height='8em' />
      ))}
    </Stack>
  );
}

export default ProjectBidsSkeleton;

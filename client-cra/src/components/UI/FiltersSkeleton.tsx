import React from 'react';

import { Skeleton, Stack } from '@mui/material';

function FiltersSkeleton() {
  return (
    <Stack spacing={2}>
      <Skeleton width='100%' height='3em' />
      <Skeleton width='100%' height='5em' />
    </Stack>
  );
}

export default FiltersSkeleton;

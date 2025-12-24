import React from 'react';

import { Skeleton, Stack } from '@mui/material';

function JobsSkeleton() {
  return (
    <Stack spacing={2}>
      {Array.from(Array(10)).map((_, index) => (
        <Skeleton width='100%' height='8em' key={index} />
      ))}
    </Stack>
  );
}

export default JobsSkeleton;

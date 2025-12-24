import React from 'react';

import { Skeleton, Stack } from '@mui/material';

function ItemSkeleton() {
  return (
    <Stack spacing={2}>
      {Array.from(Array(5)).map((_, index) => (
        <Skeleton key={`${index}-skeleton-item`} width='100%' height='8em' />
      ))}
    </Stack>
  );
}

export default ItemSkeleton;

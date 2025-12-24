import React from 'react';

import { Stack, Typography, darken, styled } from '@mui/material';

import Loader from '@components/Loader';

import HorizontalItem from './List/HorItem';

function List() {
  return (
    <RootStack sx={{ pb: 10 }}>
      <Typography variant='h5' sx={{ fontSize: '1rem', fontWeight: 500 }}>
        20 sponsors
      </Typography>
      <Stack mt={3.5} spacing={2.6} sx={{ height: '100%' }}>
        <HorizontalItem />
        <HorizontalItem />
        <HorizontalItem />
        <HorizontalItem />
        <HorizontalItem />
        <HorizontalItem />
        <HorizontalItem />
        <HorizontalItem />
        <Stack alignItems='center' justifyContent='center' py={5}>
          <Loader />
        </Stack>
      </Stack>
    </RootStack>
  );
}

export default List;

const RootStack = styled(Stack)(({ theme }) => ({
  height: '100dvh',
  padding: theme.spacing(4),
  paddingTop: theme.spacing(2),
  overflowY: 'scroll',
  backgroundColor: darken(theme.palette.bg.blurr, 0.025),
}));

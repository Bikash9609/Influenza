import React from 'react';

import { Box, Grid, Stack, styled } from '@mui/material';

import Detail from './Detail';
import Filters from './Filters';
import List from './List';

function AdsListing() {
  return (
    <RootStack direction='row'>
      <Box width='20%'>
        <Filters />
      </Box>
      <Box width='40%'>
        <List />
      </Box>
      <Box width='40%'>
        <Detail />
      </Box>
    </RootStack>
  );
}

export default AdsListing;

const RootStack = styled(Stack)(({ theme }) => ({
  height: '100dvh',
  background: theme.palette.bg.blurr,
}));

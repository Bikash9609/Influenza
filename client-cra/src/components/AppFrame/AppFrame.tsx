import React from 'react';

import { Box, Stack, styled } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { BlurrBg } from '@components/UI';

import Sidebar from './Sidebar';

function AppFrame() {
  return (
    <BlurrBg>
      <RootStack direction='row'>
        <Box
          width='7rem'
          sx={{ borderRight: '1px solid', borderColor: (theme) => theme.palette.border.gray.mid }}
        >
          <Sidebar />
        </Box>
        <Box width='calc(100vw - 7rem)'>
          <Outlet />
        </Box>
      </RootStack>
    </BlurrBg>
  );
}

export default AppFrame;

const RootStack = styled(Stack)(({ theme }) => ({
  minHeight: '100dvh',
  background: 'transparent',
}));

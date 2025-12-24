import React, { useCallback, useState } from 'react';

import { Box, Stack, styled } from '@mui/material';

import { BlurrBg } from '@components/UI';

import LeftContent from './LeftContent';
import RightContent from './RightContent';

export default function ListAppContainer() {
  const [step, setStep] = useState(0);

  const _handleStepChange = useCallback(
    (next: boolean) => {
      setStep((prev) => (next ? step + 1 : step - 1));
    },
    [step]
  );

  return (
    <BlurrBg>
      <RootStack direction='row'>
        <Box width='25%'>
          <LeftContent activeStep={step} />
        </Box>
        <Box width='68%' sx={{ height: '100dvh' }}>
          <RightContent onStepChange={_handleStepChange} step={step} />
        </Box>
      </RootStack>
    </BlurrBg>
  );
}

const RootStack = styled(Stack)(({ theme }) => ({
  width: '100vw',
  height: '100dvh',
}));

import React, { useCallback, useState } from 'react';

import { Box, Stack, Typography, styled } from '@mui/material';

import { AnimatedStack, ButtonWithLoader, Container } from '@components/UI';

import PersonalInfoForm from './Forms/PersonalInfo';
import ProfessionalInfoForm from './Forms/ProfessionalInfo';
import Review from './Forms/Review';

interface Props {
  step: number;
  onStepChange: (next: boolean) => void;
}

const title = [
  {
    title: 'Enter your personal information',
    description: 'Please enter correct details or else it might take time to review your account.',
  },
  {
    title: 'Enter your professional information',
    description: 'Please enter correct details or else it might take time to review your account.',
  },
  {
    title: 'Setup done',
    description: 'You are free to explore the platform now.',
  },
];

function RightContent({ onStepChange, step }: Props) {
  const _handleFormSubmit = useCallback(
    (value: any) => {
      onStepChange(true);
    },
    [onStepChange]
  );

  const info = title[step];
  return (
    <RootBox>
      <InnerBox>
        <Container maxWidth='lg'>
          <Stack direction='row' alignItems='center' justifyContent='space-between'>
            <Box>
              <Typography variant='h5'>{info.title}</Typography>
              <Typography variant='body2'>{info.description}</Typography>
            </Box>
            <ButtonWithLoader type='submit' form='info-form-initial'>
              Next
            </ButtonWithLoader>
          </Stack>

          <Box pt={7} mt={1.6} sx={{ height: '100%', overflowY: 'scroll' }}>
            {step === 0 && <PersonalInfoForm onFormSubmit={_handleFormSubmit} />}
            {step === 1 && <ProfessionalInfoForm onFormSubmit={_handleFormSubmit} />}
            {step === 2 && <Review onFormSubmit={_handleFormSubmit} />}
          </Box>
        </Container>
      </InnerBox>
    </RootBox>
  );
}

export default RightContent;

const RootBox = styled(AnimatedStack)(({ theme }) => ({
  height: '100dvh',
  width: '100%',
  backgroundColor: theme.palette.bg.blurr,
}));

const InnerBox = styled(AnimatedStack)(({ theme }) => ({
  height: '100%',
  padding: theme.spacing(5),
  paddingBottom: 0,
  backgroundColor: theme.palette.bg.blurr,
}));

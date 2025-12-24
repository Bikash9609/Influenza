import * as React from 'react';

import { colors, lighten, styled } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Typography from '@mui/material/Typography';

import { Logo } from '@components/UI';

const steps = [
  {
    label: 'Personal Information',
    description: `Enter your personal information.`,
  },
  {
    label: 'Professional Information',
    description: 'Enter information about your professional life and more.',
  },
  {
    label: 'Review',
    description: `Your profile is being reviewd by us.`,
  },
];

interface Props {
  activeStep: number;
}

export default function LeftContent({ activeStep = 0 }: Props) {
  return (
    <RootBox>
      <Box>
        <Logo height='48rem' />
      </Box>

      <Box mt={10}>
        <Typography variant='h1' sx={{ fontSize: '1.6rem', fontWeight: 500 }}>{`Step ${
          activeStep + 1
        }`}</Typography>
        <Typography mt={2} variant='body2'>
          {steps[activeStep].description}
        </Typography>
      </Box>

      <StepperStyled activeStep={activeStep} orientation='vertical' sx={{ mt: 5 }}>
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabelStyled
              optional={index === 2 ? <Typography variant='caption'>Last step</Typography> : null}
            >
              {step.label}
            </StepLabelStyled>
          </Step>
        ))}
      </StepperStyled>
    </RootBox>
  );
}

const RootBox = styled(Box)(({ theme }) => ({
  height: '100dvh',
  padding: theme.spacing(5),
  backgroundColor: theme.palette.bg.blurr,
}));

const StepperStyled = styled(Stepper)((theme) => ({
  '& .MuiStepConnector-root': {
    marginLeft: '1rem',
    '& .MuiStepConnector-line': {
      minHeight: '2.8rem',
    },
  },
}));

const StepLabelStyled = styled(StepLabel)(({ theme }) => ({
  '& .MuiStepLabel-iconContainer': {
    '& svg': {
      width: '2rem',
      height: '2rem',
      marginRight: '1rem',
      color: lighten(theme.palette.primary.light, 0.4),
      borderRadius: '2rem',
      border: '1px solid',
      borderColor: 'transparent',
      '& .MuiStepIcon-text': {
        fill: theme.palette.primary.main,
      },
      '&.Mui-active': {
        color: theme.palette.primary.main,
        '& .MuiStepIcon-text': {
          fill: theme.palette.common.white,
        },
      },
      '&.Mui-completed': {
        color: colors.green[600],
      },
    },
  },
}));

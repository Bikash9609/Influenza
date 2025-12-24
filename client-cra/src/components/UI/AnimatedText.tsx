import React from 'react';

import { Box, Typography, TypographyProps, styled } from '@mui/material';

interface Props {
  text: string;
}
export function ColorAnimatedRTL({ text }: Props) {
  return <StyledText>{text}</StyledText>;
}

const StyledText = styled(Typography)`
  text-transform: capitalize;
  background-image: linear-gradient(-225deg, #231557 0%, #44107a 29%, #ff1361 67%, #fff800 100%);
  background-size: auto auto;
  background-clip: border-box;
  background-size: 200% auto;
  color: #fff;
  background-clip: text;
  text-fill-color: transparent;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: textclip 2s linear infinite;
  display: inline-block;

  @keyframes textclip {
    to {
      background-position: 200% center;
    }
  }
`;

interface WaveTextProps {
  text: string;
  variant: TypographyProps['variant'];
}

export function WaterWaveText({ text, variant }: WaveTextProps) {
  return (
    <StyledWaveAnimatedText>
      <div className='content'>
        <Typography variant={variant}>{text}</Typography>
        <Typography variant={variant}>{text}</Typography>
      </div>
    </StyledWaveAnimatedText>
  );
}

const StyledWaveAnimatedText = styled(Box)`
  .content {
    position: relative;
  }

  .content .MuiTypography-root {
    color: #fff;
    font-size: 4em;
    position: absolute;
    transform: translate(-50%, -50%);
  }
  @media (max-width: 768px) {
    font-size: 0.9rem;
  }

  .content .MuiTypography-root:nth-child(1) {
    color: transparent;
    color: #fff;
    -webkit-text-stroke: 2px #03a9f4;
  }

  .content .MuiTypography-root:nth-child(2) {
    color: #025277;
    animation: animate 4s ease-in-out infinite;
  }

  @keyframes animate {
    0%,
    100% {
      clip-path: polygon(
        0% 45%,
        16% 44%,
        33% 50%,
        54% 60%,
        70% 61%,
        84% 59%,
        100% 52%,
        100% 100%,
        0% 100%
      );
    }

    50% {
      clip-path: polygon(
        0% 60%,
        15% 65%,
        34% 66%,
        51% 62%,
        67% 50%,
        84% 45%,
        100% 46%,
        100% 100%,
        0% 100%
      );
    }
  }
`;

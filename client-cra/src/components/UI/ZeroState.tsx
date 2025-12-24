import React from 'react';

import { Box, Stack, Typography, styled } from '@mui/material';

import Image404 from '@assets/images/common/404/2.png';

interface Props {
  title?: string;
  sub?: string;
}

export function ZeroState(props: Props) {
  return (
    <Stack width='100%' alignItems='center' justifyContent='center'>
      <Stack alignItems='center' justifyContent='center' maxWidth='20em' width='100%'>
        <ImageBox sx={{ width: 'max-content', objectFit: 'contain', height: '15.6em' }}>
          <img src={Image404} alt='404 Not Found' />
        </ImageBox>
        <Typography textAlign='center' variant='h5' fontWeight={700} mt={2} color='GrayText'>
          {props.title ?? 'No Items'}
        </Typography>
        {props.sub && (
          <Typography textAlign='center' variant='body2' color='GrayText'>
            {props.sub ?? 'No Items'}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

const ImageBox = styled(Box)`
  img {
    width: 100%;
    height: 100%;
  }
`;

import React from 'react';

import { Backdrop, CircularProgress, Stack, SxProps, colors } from '@mui/material';

type ILoaderProps =
  | { fullScreen?: boolean; centered?: boolean }
  | { fullScreen: true; centered?: false }
  | { centered: true; fullScreen?: false };

type Props = ILoaderProps & {
  spinnerSx?: SxProps;
  size?: number;
};

function Loader({ fullScreen, centered, size, spinnerSx }: Props) {
  const spinnerComponent = (
    <CircularProgress
      color='primary'
      size={size || 50}
      sx={{
        p: 1,
        borderRadius: '20px',
        ...spinnerSx,
      }}
    />
  );

  if (fullScreen) {
    return (
      <Backdrop open sx={{ zIndex: 1 }}>
        {spinnerComponent}
      </Backdrop>
    );
  }

  if (centered) {
    return (
      <Stack alignItems={'center'} width='100%' py={2}>
        {spinnerComponent}
      </Stack>
    );
  }

  return spinnerComponent;
}

export default Loader;

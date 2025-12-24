import * as React from 'react';

import Box from '@mui/material/Box';
import CircularProgress, { CircularProgressProps } from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

export function CircularProgressWithLabel(
  props: CircularProgressProps & { value: number; maxValue: number }
) {
  const isError = props.maxValue - props.value <= 0;
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress
        variant={isError ? 'determinate' : 'determinate'}
        {...props}
        value={isError ? 100 : (props.value / props.maxValue) * 100}
        size={30}
        color={isError ? 'error' : undefined}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant='caption' component='div' color='text.secondary' sx={{ zIndex: '1' }}>
          {props.maxValue - props.value}
        </Typography>
      </Box>
    </Box>
  );
}

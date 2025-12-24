import React from 'react';

import { Button, ButtonProps, CircularProgress, styled } from '@mui/material';

type WithLoaderProps = ButtonProps & { isLoading?: boolean };

export function ButtonWithLoader({ isLoading, startIcon, disabled, ...props }: WithLoaderProps) {
  return (
    <Button
      {...props}
      startIcon={isLoading ? <Spinner /> : startIcon}
      disabled={isLoading || disabled}
    >
      {props.children}
    </Button>
  );
}

export const Spinner = styled(CircularProgress)(({ theme }) => ({
  color: theme.palette.background.paper,
  width: '1.3em !important',
  height: '1.3em !important',
}));

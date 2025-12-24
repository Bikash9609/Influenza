import React from 'react';

import { SnackbarProps } from '@mui/material';

type Props = SnackbarProps;

export function Snackbar({ ...rest }: Props) {
  return <Snackbar {...rest} />;
}

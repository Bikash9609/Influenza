import React from 'react';

import { Stack } from '@mui/material';
import { ICellRendererParams } from 'ag-grid-community';

import { DenseButton } from '../Buttons';

type Props = ICellRendererParams;

export const BaseButton = ({ data }: Props) => {
  return (
    <Stack alignItems='center' justifyContent='center' sx={{ height: '100%', width: '100%' }}>
      <DenseButton sx={{ fontSize: '0.8rem', my: 0 }} variant='outlined'>
        Upload
      </DenseButton>
    </Stack>
  );
};

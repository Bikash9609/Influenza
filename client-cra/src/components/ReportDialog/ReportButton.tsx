import React from 'react';

import { ButtonProps } from '@mui/material';
import { AiOutlineExclamationCircle } from 'react-icons/ai';

import { DenseButton, DenseButtonProps } from '@components/UI';

function ReportButton({
  onClick,
  sx,
  ...rest
}: { onClick: () => void } & ButtonProps & DenseButtonProps) {
  return (
    <DenseButton
      variant='outlined'
      startIcon={<AiOutlineExclamationCircle />}
      color='error'
      title='Report this project'
      {...rest}
      onClick={onClick}
    >
      Report
    </DenseButton>
  );
}

export default ReportButton;

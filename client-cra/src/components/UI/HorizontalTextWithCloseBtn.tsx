import React from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { IconButton, Stack, StackProps, Typography, TypographyVariant } from '@mui/material';

interface Props {
  text: string;
  onClose: React.MouseEventHandler<HTMLButtonElement>;
  variant?: TypographyVariant;
  subtitle?: string;
  stackProps?: StackProps;
}

// Horizontally align the text and the close button use @mui/material
function HorizontalTextWithCloseBtn({ variant, onClose, text, subtitle, stackProps }: Props) {
  return (
    <Stack direction='row' alignItems='center' justifyContent='space-between' {...stackProps}>
      <Typography variant={variant}>
        {text}
        <Typography hidden={!subtitle} variant='body2' color='GrayText'>
          {subtitle}
        </Typography>
      </Typography>
      <IconButton onClick={onClose}>
        <CloseIcon fontSize='medium' />
      </IconButton>
    </Stack>
  );
}

export default HorizontalTextWithCloseBtn;

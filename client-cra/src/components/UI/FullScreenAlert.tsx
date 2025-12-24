import React from 'react';

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  darken,
  styled,
} from '@mui/material';

import { DenseButton } from './Buttons';

interface FullScreenAlertProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
}

function FullScreenAlert({ open, onClose, description, title }: FullScreenAlertProps) {
  return (
    <StyledDialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{description}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <DenseButton sx={{ color: '#fff', opacity: 0.8 }} className='cancelBtn' variant='text'>
          Cancel
        </DenseButton>
        <DenseButton>View</DenseButton>
      </DialogActions>
    </StyledDialog>
  );
}

export default FullScreenAlert;

const StyledDialog = styled(Dialog)`
  & .MuiPaper-root {
    background: ${darken('#3364fb', 0.6)};
    color: #fff;
    padding: 0.5rem;
  }

  & .MuiDialogContent-root {
    & .MuiTypography-root {
      color: #f5f3f3da;
    }
  }

  & .cancelBtn {
    &:hover {
      background-color: rgba(255, 255, 255, 0.15);
    }
  }
`;

import React, { PropsWithChildren, useState } from 'react';

import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { ClickAwayListener, IconButton, Stack, StackProps, styled } from '@mui/material';
import Popover, { PopoverProps } from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

interface Props {
  text: string;
  anchorOrigin?: PopoverProps['anchorOrigin'];
}

export const InfoPopover = ({ text, anchorOrigin }: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!event.currentTarget) return;
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setOpen(false);
  };

  const id = open ? 'simple-popover' : undefined;

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <div>
        <IconButton aria-describedby={id} onMouseEnter={handleClick}>
          <HelpOutlineIcon />
        </IconButton>
        <StyledMuiPopover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={
            anchorOrigin ?? {
              vertical: 'bottom',
              horizontal: 'left',
            }
          }
        >
          <Typography variant='body2' sx={{ p: 2, fontSize: '0.9rem' }}>
            {text}
          </Typography>
        </StyledMuiPopover>
      </div>
    </ClickAwayListener>
  );
};

const StyledMuiPopover = styled(Popover)`
  & .MuiPaper-root.MuiPopover-paper {
    box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;
    max-width: 20em;
    background: #fff;
  }
`;

interface TextWithInfoPopoverProps extends PropsWithChildren, Props {
  stackProps?: StackProps;
}

export function TextWithInfoPopver({ children, stackProps, ...rest }: TextWithInfoPopoverProps) {
  return (
    <Stack {...stackProps} direction='row' alignItems='center' justifyContent='flex-start'>
      {children} <InfoPopover {...rest} />
    </Stack>
  );
}

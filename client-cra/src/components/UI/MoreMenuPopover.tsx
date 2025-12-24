import React from 'react';

import {
  IconButton,
  IconButtonProps,
  ListItemButton,
  ListItemIcon,
  Menu,
  MenuProps as MuiMenuProps,
  alpha,
  styled,
} from '@mui/material';
import { BsArrowLeft, BsThreeDotsVertical } from 'react-icons/bs';

const menuId = 'popover-menu';

interface Props {
  size?: IconButtonProps['size'];
  disabledMouseOverAction?: boolean;
}

function PopoverMenu({ children, size, disabledMouseOverAction }: React.PropsWithChildren<Props>) {
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  const isMenuOpen = Boolean(anchorEl);

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    if (!event.isPropagationStopped()) event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  return (
    <>
      <IconButton
        size={size}
        onClick={handleMenuOpen}
        onMouseOver={disabledMouseOverAction ? undefined : handleMenuOpen}
      >
        <BsThreeDotsVertical />
      </IconButton>
      <StyledMenu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        id={menuId}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={isMenuOpen}
        onClose={handleMenuClose}
        onClick={(e) => e.stopPropagation()}
      >
        <ListItemButton onClick={handleMenuClose}>
          <ListItemIcon>
            <BsArrowLeft />
          </ListItemIcon>
        </ListItemButton>
        {children}
      </StyledMenu>
    </>
  );
}

export default PopoverMenu;

const StyledMenu = styled((props: MuiMenuProps) => <Menu elevation={0} {...props} />)(
  ({ theme }) => ({
    '& .MuiPaper-root': {
      borderRadius: 6,
      marginTop: theme.spacing(1),
      minWidth: 180,
      maxWidth: 250,
      color: theme.palette.mode === 'light' ? 'rgb(55, 65, 81)' : theme.palette.grey[300],
      boxShadow:
        'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
      '& .MuiMenu-list': {
        padding: '4px 0',
        background: 'white',
      },
      '& .MuiMenuItem-root': {
        '& .MuiSvgIcon-root': {
          minWidth: '2em',
          fontSize: '1.4rem',
          color: theme.palette.text.secondary,
          marginRight: theme.spacing(1.5),
        },
        '&:active': {
          backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
        },
      },
    },
  })
);

import { ListItemIcon, ListItemText, alpha, styled } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem, { MenuItemProps } from '@mui/material/MenuItem';

export interface Option {
  title: string;
  value: string;
  icon?: React.ReactNode;
  sub?: string;
  menuItemProps?: MenuItemProps;
}

export interface MoreMenuProps {
  anchorEl: null | HTMLElement;
  options: Option[];
  onItemClick: (item: Option) => void;
  onClose: () => void;
  maxWidth?: string;
}

export default function ActionMenu({
  anchorEl,
  options,
  onClose,
  onItemClick,
  maxWidth,
}: MoreMenuProps) {
  return (
    <div>
      <StyledMenu
        id='demo-positioned-menu'
        aria-labelledby='demo-positioned-button'
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={onClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
        slotProps={{ paper: { sx: { bgcolor: 'white', maxWidth } } }}
      >
        {options.map((item) => (
          <MenuItem
            key={item.value}
            onClick={() => onItemClick(item)}
            sx={{ wordWrap: 'break-word', whiteSpace: 'unset' }}
            {...item.menuItemProps}
          >
            {item.icon && <ListItemIcon sx={{ fontSize: '1.4rem' }}>{item.icon}</ListItemIcon>}
            <ListItemText
              primary={item.title}
              primaryTypographyProps={{
                variant: 'body2',
                sx: { wordWrap: 'break-word', whiteSpace: 'unset' },
              }}
              secondary={item.sub}
              secondaryTypographyProps={{
                variant: 'caption',
                whiteSpace: 'unset',
                sx: {
                  wordWrap: 'break-word',
                  whiteSpace: 'unset',
                  color: 'GrayText',
                  fontSize: '0.8rem',
                },
              }}
            />
          </MenuItem>
        ))}
      </StyledMenu>
    </div>
  );
}

const StyledMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 6,
    marginTop: theme.spacing(1),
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
}));

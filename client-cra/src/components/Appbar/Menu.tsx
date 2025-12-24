import { useCallback, useState } from 'react';

import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import CalendarViewDayOutlinedIcon from '@mui/icons-material/CalendarViewDayOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import ReviewsOutlinedIcon from '@mui/icons-material/ReviewsOutlined';
import {
  Avatar,
  Box,
  Divider,
  ListItemAvatar,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  MenuProps as MuiMenuProps,
  Skeleton,
  Stack,
  Typography,
  alpha,
  colors,
  styled,
} from '@mui/material';
import { useSelector } from 'react-redux';

import { FeedbackDialog } from '@components/ReportDialog';
import { Link } from '@components/UI';
import { AppRoutePaths } from '@constants/appRoutes';
import { getUserInfo } from '@features/auth/authSlice';
import { withSlashPrefix } from '@helpers/router';

interface MenuProps {
  anchorEl: HTMLElement | null;
  isMenuOpen: boolean;
  handleMenuClose: () => void;
}

const menuId = 'popover-menu';

function PopoverMenu({ anchorEl, handleMenuClose, isMenuOpen }: MenuProps) {
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const userInfo = useSelector(getUserInfo);

  const toggleFeedbackForm = useCallback(() => {
    setShowFeedbackForm((prev) => !prev);
  }, []);

  return (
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
    >
      <Box>
        {userInfo ? (
          <>
            <MenuItem>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: colors.blue[600] }} src={userInfo.profile_pic_url}>
                  {userInfo.first_name[0]}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={`${userInfo.first_name} ${userInfo.last_name}`}
                primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                secondary={userInfo.email}
                secondaryTypographyProps={{ variant: 'caption', color: 'GrayText' }}
              />
            </MenuItem>
            <Divider />
            <Link href='/profile'>
              <MenuItem onClick={handleMenuClose}>
                <ListItemIcon>
                  <AccountCircleOutlinedIcon />
                </ListItemIcon>
                <Typography variant='body2'>Profile</Typography>
              </MenuItem>
            </Link>
            <Link href='/my-jobs'>
              <MenuItem onClick={handleMenuClose}>
                <ListItemIcon>
                  <CalendarViewDayOutlinedIcon />
                </ListItemIcon>
                <Typography variant='body2'>My Jobs</Typography>
              </MenuItem>
            </Link>
            <MenuItem onClick={handleMenuClose}>
              <ListItemIcon onClick={toggleFeedbackForm}>
                <ReviewsOutlinedIcon />
              </ListItemIcon>
              <Typography onClick={toggleFeedbackForm} variant='body2'>
                Send Feedback
              </Typography>
              <FeedbackDialog show={showFeedbackForm} onClose={toggleFeedbackForm} />
            </MenuItem>
            <Divider sx={{ my: 1 }} />
            <Link href='/logout'>
              <MenuItem onClick={handleMenuClose}>
                <ListItemIcon color='error'>
                  <LogoutIcon color='error' />
                </ListItemIcon>
                <Typography variant='body2' color='error'>
                  Logout
                </Typography>
              </MenuItem>
            </Link>
            <Divider sx={{ my: 1 }} />
            <Stack
              direction='row'
              alignItems='center'
              justifyContent='flex-start'
              flexWrap='wrap'
              spacing={1}
              sx={{ px: 2 }}
            >
              <Link href={withSlashPrefix(AppRoutePaths.privacy)}>
                <LinkItem variant='caption' color='GrayText' onClick={handleMenuClose}>
                  Privacy Policy
                </LinkItem>
              </Link>
              <Link href={withSlashPrefix(AppRoutePaths.termsAndConditions)}>
                <LinkItem variant='caption' color='GrayText' onClick={handleMenuClose}>
                  Terms & Conditions
                </LinkItem>
              </Link>
              <Link href={withSlashPrefix(AppRoutePaths.userGuidelines)}>
                <LinkItem variant='caption' color='GrayText' onClick={handleMenuClose}>
                  User Guidelines
                </LinkItem>
              </Link>
            </Stack>
          </>
        ) : (
          <Stack p={1} px={1} spacing={0.5}>
            <Skeleton width='100%' height='3em' />
            <Skeleton width='100%' height='2em' />
            <Skeleton width='100%' height='2em' />
          </Stack>
        )}
      </Box>
    </StyledMenu>
  );
}

export default PopoverMenu;

const StyledMenu = styled((props: MuiMenuProps) => <Menu elevation={0} {...props} />)(
  ({ theme }) => ({
    '& .MuiPaper-root': {
      borderRadius: 6,
      marginTop: theme.spacing(1),
      minWidth: 220,
      maxWidth: 350,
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

const LinkItem = styled(Typography)(() => ({
  fontSize: '0.75rem',
}));

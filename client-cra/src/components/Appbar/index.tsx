import * as React from 'react';

import { Create } from '@mui/icons-material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import NotificationsIcon from '@mui/icons-material/Notifications';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import TextsmsIcon from '@mui/icons-material/Textsms';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  IconButton,
  Skeleton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  colors,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useSelector } from 'react-redux';
import { useNavigation } from 'react-router-dom';

import { NotificationPanel, useNotificationPanel } from '@components/NotificationPanel';
import { Link } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';
import { AppRoutePaths } from '@constants/appRoutes';
import { getIsAuthenticated, getUserInfo } from '@features/auth/authSlice';
import { withSlashPrefix } from '@helpers/router';
import { useSocketContext } from '@hoc/socket.context';

import PopoverMenu from './Menu';
import MobileMenu from './MobileMenu';

export default function PrimarySearchAppBar() {
  const { state } = useNavigation();
  const { online, unreadCount, unreadNotif } = useSocketContext();
  const notifPanel = useNotificationPanel();

  const isAuthenticated = useSelector(getIsAuthenticated);
  const userInfo = useSelector(getUserInfo);

  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState<HTMLElement | null>(null);

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    if (!isAuthenticated) return;
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    handleMobileMenuClose();
  };

  const mobileMenuId = 'primary-search-account-menu-mobile';

  const unreadNotifs = (unreadNotif || 0) > 0 ? unreadNotif : null;

  const accountCircle = (
    <Box sx={{ pr: 2 }}>
      <IndicatorBadge
        variant='dot'
        invisible={!online}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        color='success'
      >
        <Avatar
          src={userInfo?.profile_pic_url}
          sx={{
            width: '1.5em',
            height: '1.5em',
            mr: -1,
          }}
          onClick={handleProfileMenuOpen}
          onMouseOver={handleProfileMenuOpen}
        >
          {userInfo?.first_name?.[0]}
        </Avatar>
      </IndicatorBadge>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1, height: '100%', maxHeight: '64px' }}>
      <AppBar
        sx={{
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          bgcolor: 'bg.blue.superBlue',
        }}
        color='secondary'
      >
        <Toolbar>
          {/* <BackButton variant='text' sx={{ color: 'white' }}>
            My Project
          </BackButton> */}

          <Link href={withSlashPrefix(AppRoutePaths.home)}>
            <Stack direction='row' alignItems='center' component='div'>
              <img height='40px' src={'/logo_512x512.png'} alt='Frulow' />
              <Typography variant='caption' ml={1} sx={{ lineHeight: 1 }}>
                Frulow
                <Typography
                  variant='caption'
                  sx={{ fontSize: '0.8em', color: '#fff', opacity: 0.75, display: 'block' }}
                >
                  Truly Free Working
                </Typography>
              </Typography>
            </Stack>
          </Link>

          <Box sx={{ flexGrow: 1 }} />
          {state === 'loading' && !isAuthenticated ? (
            <Stack
              direction='row'
              alignItems='center'
              spacing={3}
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              <Skeleton sx={{ bgcolor: 'white', height: '1.5em', width: '2em' }} />
              <Skeleton
                sx={{ bgcolor: 'white', height: '2em', width: '2em', borderRadius: '50%' }}
              />
              <Skeleton width='3em' sx={{ bgcolor: 'white', height: '2em', width: '20em' }} />
            </Stack>
          ) : (
            <Stack
              direction='row'
              alignItems='center'
              spacing={3}
              sx={{ display: { xs: 'none', md: 'flex' } }}
            >
              {isAuthenticated ? (
                <Stack direction='row' alignItems='center' spacing={1}>
                  <Tooltip title='Chat'>
                    <Link href='/chat'>
                      <IconButton
                        size='large'
                        edge='end'
                        aria-label='account of current user'
                        aria-haspopup='true'
                        color='inherit'
                      >
                        <UnreadCountBadge
                          color='info'
                          badgeContent={unreadCount}
                          invisible={!unreadCount}
                          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        >
                          <TextsmsIcon />
                        </UnreadCountBadge>
                      </IconButton>
                    </Link>
                  </Tooltip>

                  <IconButton
                    size='large'
                    edge='end'
                    aria-label='account of current user'
                    aria-haspopup='true'
                    color='inherit'
                    sx={{ mr: 1 }}
                    onClick={notifPanel.handleNotificationsPanelOpen}
                    onMouseOver={notifPanel.handleNotificationsPanelOpen}
                  >
                    <UnreadCountBadge
                      color='info'
                      badgeContent={unreadNotifs}
                      invisible={!unreadNotifs}
                      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                      {unreadNotifs ? <NotificationsActiveIcon /> : <NotificationsIcon />}
                    </UnreadCountBadge>
                  </IconButton>
                  <NotificationPanel
                    anchorEl={notifPanel.anchorEl}
                    handleMenuClose={notifPanel.handleNotificationPanelClose}
                    isMenuOpen={Boolean(notifPanel.anchorEl)}
                    onNotifClick={notifPanel.handleNotificationClick}
                    data={notifPanel.notifQuery?.data?.package || []}
                    isLoading={notifPanel.notifQuery.isLoading}
                  />

                  {accountCircle}
                </Stack>
              ) : (
                <Link href={'/auth'}>
                  <IconButton
                    size='large'
                    edge='end'
                    aria-label='account of current user'
                    aria-haspopup='true'
                    onClick={handleProfileMenuOpen}
                    color='inherit'
                  >
                    <AccountCircle />
                  </IconButton>
                </Link>
              )}

              <Link href='/project/create'>
                <Button
                  sx={{
                    borderRadius: '20px',
                    py: 1,
                    height: 'max-content',
                  }}
                  variant='contained'
                  color='primary'
                  startIcon={<Create />}
                >
                  Create Job
                </Button>
              </Link>
            </Stack>
          )}

          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>{accountCircle}</Box>
        </Toolbar>
      </AppBar>
      {mobileMoreAnchorEl && (
        <MobileMenu
          handleMobileMenuClose={handleMobileMenuClose}
          handleProfileMenuOpen={handleProfileMenuOpen}
          isMobileMenuOpen={isMobileMenuOpen}
          mobileMenuId={mobileMenuId}
          mobileMoreAnchorEl={mobileMoreAnchorEl}
        />
      )}
      <PopoverMenu anchorEl={anchorEl} handleMenuClose={handleMenuClose} isMenuOpen={isMenuOpen} />
    </Box>
  );
}

const IndicatorBadge = styled(Badge)`
  margin-right: 0.5em;
  & .MuiBadge-dot {
    background: ${colors.green[400]};
    width: 0.8em;
    height: 0.8em;
    border-radius: 1em;
  }
`;
const UnreadCountBadge = styled(Badge)`
  margin-right: 0.5em;
  & .MuiBadge-standard {
    background: ${colors.deepOrange[600]};
    border-radius: 1em;
    bottom: 0.8em;
  }
`;

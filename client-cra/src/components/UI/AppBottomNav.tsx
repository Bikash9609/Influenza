import React, { useMemo } from 'react';

import {
  Badge,
  Box,
  BottomNavigation as MuiBottomNavigation,
  BottomNavigationAction as MuiBottomNavigationAction,
  Paper,
  styled,
} from '@mui/material';
import {
  BsBell,
  BsBellFill,
  BsChatRightDots,
  BsChatRightDotsFill,
  BsFillHouseDoorFill,
  BsFillPencilFill,
  BsGrid,
  BsGridFill,
  BsHouseDoor,
  BsPencilSquare,
} from 'react-icons/bs';
import { NavLink } from 'react-router-dom';

import { AppRoutePaths, AppRouterFullPath } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';
import { useSocketContext } from '@hoc/socket.context';
import { useAppbarConfig } from '@hooks/useAppbarConfig';

interface Props {
  link: string;
  icon: React.ReactNode;
  label: string;
  activeIcon: React.ReactNode;
  notif?: {
    content: number | string;
    color: 'primary' | 'secondary' | 'error';
  };
}
function CustomBottomNavigation({ icon, link, label, activeIcon, notif }: Props) {
  return (
    <NavLink to={link}>
      {({ isActive, isPending }) => (
        <BottomNavigationAction
          disabled={isPending}
          showLabel
          label={label}
          icon={
            <Badge badgeContent={notif?.content} color={notif?.color}>
              {isActive ? activeIcon : icon}
            </Badge>
          }
        />
      )}
    </NavLink>
  );
}

export function AppBottomNav() {
  const { hide } = useAppbarConfig();
  const { unreadCount, unreadNotif } = useSocketContext();

  const paths = useMemo(() => {
    return [
      {
        icon: <BsHouseDoor />,
        label: 'Home',
        link: AppRoutePaths.home,
        activeIcon: <BsFillHouseDoorFill />,
      },
      {
        icon: <BsChatRightDots />,
        label: 'Chat',
        link: AppRoutePaths.chat,
        activeIcon: <BsChatRightDotsFill />,
        notif: {
          color: 'error',
          content: unreadCount,
        },
      },
      {
        icon: <BsPencilSquare />,
        label: 'Create',
        link: AppRouterFullPath['project.create'],
        activeIcon: <BsFillPencilFill />,
      },
      {
        icon: <BsBell />,
        label: 'Notifications',
        link: AppRoutePaths.notifications,
        activeIcon: <BsBellFill />,
        notif: {
          color: 'error',
          content: (unreadNotif || 0) > 0 ? unreadNotif : null,
        },
      },
      {
        icon: <BsGrid />,
        label: 'Menu',
        link: AppRoutePaths.menu,
        activeIcon: <BsGridFill />,
      },
    ] as Props[];
  }, [unreadCount, unreadNotif]);

  if (hide) return null;

  return (
    <Box sx={{ display: { xs: 'block', md: 'none' } }}>
      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: (theme) => theme.zIndex.appBar + 5,
          bgcolor: 'white',
          py: 1,
          paddingLeft: '3rem',
          paddingRight: '3rem',
        }}
        elevation={3}
      >
        <BottomNavigation showLabels sx={{ height: 'max-content', bgcolor: 'transparent' }}>
          {paths.map((item) => (
            <CustomBottomNavigation
              key={item.link}
              icon={item.icon}
              label={item.label}
              link={withSlashPrefix(item.link)}
              activeIcon={item.activeIcon}
              notif={item.notif}
            />
          ))}
        </BottomNavigation>
      </Paper>
      <Paper
        sx={{
          background: 'transparent',
          height: '2rem',
        }}
      />
    </Box>
  );
}

const BottomNavigation = styled(MuiBottomNavigation)`
  & .active > .MuiButtonBase-root {
    & .MuiBottomNavigationAction-label {
      color: ${({ theme }) => theme.palette.primary.dark};
    }
    svg {
      fill: ${({ theme }) => theme.palette.primary.main};
      color: ${({ theme }) => theme.palette.primary.main};
    }
  }
`;

const BottomNavigationAction = styled(MuiBottomNavigationAction)`
  & .MuiBottomNavigationAction-label {
    font-size: 0.65rem;
  }
  svg {
    font-size: 1.5rem;
  }
`;

import React from 'react';

import { Avatar, IconButton, Stack, Typography, colors, lighten, styled } from '@mui/material';
import { BsBank, BsBarChartSteps, BsClockHistory, BsShop } from 'react-icons/bs';

import { Logo } from '@components/UI';

const menuItems = [
  { title: 'Dashboard', icon: <BsBarChartSteps /> },
  { title: 'Ads Bazzar', icon: <BsShop /> },
  { title: 'Earnings', icon: <BsBank /> },
  { title: 'History', icon: <BsClockHistory /> },
];

function Sidebar() {
  return (
    <RootStack alignItems='center' justifyContent='space-between'>
      <Logo height='46rem' logoOnly />
      <Stack spacing={2}>
        {menuItems.map((item) => (
          <MenuItemStyled
            alignItems='center'
            justifyContent='flex-start'
            key={item.title}
            className={[item.title === 'Ads Bazzar' && 'active'].join(' ')}
          >
            <IconButton>{item.icon}</IconButton>
            <Typography variant='body2' sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
              {item.title}
            </Typography>
          </MenuItemStyled>
        ))}
      </Stack>
      <Stack width='100%'>
        <MenuItemStyled
          alignItems='center'
          justifyContent='flex-start'
          width='100%'
          className='outlined'
        >
          <Avatar
            sx={{ width: '2.6rem', height: '2.6rem' }}
            src='https://mui.com/static/images/avatar/1.jpg'
          />
          <Typography variant='body2' sx={{ fontWeight: 600, fontSize: '0.75rem', mt: 1 }}>
            Profile
          </Typography>
        </MenuItemStyled>
      </Stack>
    </RootStack>
  );
}

export default Sidebar;

const RootStack = styled(Stack)(({ theme }) => ({
  backgroundColor: lighten(colors.blueGrey[50], 0.9),
  height: '100dvh',
  padding: theme.spacing(1),
}));

const MenuItemStyled = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius + 5,
  cursor: 'pointer',
  color: colors.grey[600],
  svg: {
    fill: colors.grey[600],
    fontSize: '1.6rem',
  },

  '&:hover': {
    backgroundColor: lighten(colors.blueGrey[100], 0.3),
  },
  '&.active': {
    backgroundColor: theme.palette.common.white,
    boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
    color: theme.palette.primary.main,
    svg: {
      fill: theme.palette.primary.main,
    },
  },
  '&.outlined': {
    background: lighten(theme.palette.primary.main, 0.85),
    '&:hover': {
      backgroundColor: lighten(colors.blueGrey[100], 0.1),
    },
  },
}));

import { Box, LinearProgress, Stack } from '@mui/material';
import { animated, useSpring } from '@react-spring/web';
import { useSelector } from 'react-redux';
import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom';

import { AnimatedTexts, AppBottomNav } from '@components/UI';
import { getIsAuthLoading } from '@features/auth/authSlice';
import { ConfirmProvider } from '@hoc/confirm.context';
import { withValidateEmailVerification } from '@hoc/withValidateEmailVerification';

import Navbar from '../Appbar';

const AnimatedStack = animated(Stack);

export const Layout = withValidateEmailVerification(() => {
  const isAuthLoading = useSelector(getIsAuthLoading);
  const { state } = useNavigation();

  const animation = useSpring({
    from: {
      transform: 'translateY(-100%)', // Starting position (slide down from bottom)
    },
    to: {
      transform: 'translateY(0%)', // Ending position (slide up to its original position)
    },
    config: {
      tension: 200, // Animation strength (higher value for stronger animation)
      friction: 20, // Animation speed (higher value for slower animation)
    },
  });

  return (
    <ConfirmProvider>
      {/* <Navbar /> */}
      {/* <Box sx={{ height: ['3.05em', '3.5em', '64px'] }} /> */}
      {(isAuthLoading || state === 'loading') && (
        <LinearProgress
          variant='indeterminate'
          sx={{
            position: 'fixed',
            left: 0,
            width: '100%',
            zIndex: 111,
            top: ['3.08em', '3.5em', '3.5em'],
          }}
        />
      )}
      {!isAuthLoading ? (
        <main>
          <Outlet />
          <ScrollRestoration />
          <AppBottomNav />
        </main>
      ) : (
        <AnimatedStack
          alignItems='center'
          justifyContent='center'
          style={animation}
          sx={{
            height: { xs: '93dvh', md: 'calc(100dvh - 64px)' },
            width: '100vw',
            bgcolor: 'bg.blue.superBlue',
          }}
        >
          <AnimatedTexts.WaterWaveText variant='h5' text='Frulow' />
        </AnimatedStack>
      )}
    </ConfirmProvider>
  );
});

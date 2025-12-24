import { useEffect } from 'react';

import { Paper, Stack, Typography } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useDispatch } from 'react-redux';

import Loader from '@components/Loader';
import { logoutUser } from '@features/auth/authSlice';
import { removeToken } from '@helpers/index';
import useRouter from '@hooks/useRouter';

import Page from '../components/Page';

export const LogoutPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    removeToken();
    if (window.ReactNativeWebView)
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'Logout', data: {} }));
    dispatch(logoutUser({}));
    router.replace('/');
  }, [dispatch, router]);

  return (
    <Page>
      <Helmet>
        <title>Logging out... | Frulow</title>
      </Helmet>
      <Stack alignItems='center' justifyContent='center' width='100vw' height='calc(100vh - 64px)'>
        <Paper>
          <Stack alignItems='center' justifyContent='center' sx={{ p: 3 }}>
            <Loader />
            <Typography variant='body1'>Logging you out...</Typography>
          </Stack>
        </Paper>
      </Stack>
    </Page>
  );
};

export default LogoutPage;

import React, { useCallback, useEffect, useState } from 'react';

import { Box, styled } from '@mui/material';
import {
  CredentialResponse,
  TokenResponse,
  useGoogleLogin,
  useGoogleOneTapLogin,
} from '@react-oauth/google';
import axios from 'axios';
import { BsGoogle } from 'react-icons/bs';
import { useDispatch, useSelector } from 'react-redux';

import { AlertBars, ButtonWithLoader, LoadingBackdrop } from '@components/UI';
import analytics from '@helpers/analytics';
import useRouter from '@hooks/useRouter';

import api from './api';
import { fetchUserInfo, getIsAuthLoading, getIsAuthenticated, setUserInfo } from './authSlice';
import { getToken, saveToken } from '../../helpers';

function ProvideGoogleLogin() {
  const router = useRouter();
  const dispatch = useDispatch();

  const isAuthLoading = useSelector(getIsAuthLoading);
  const isAuthenticated = useSelector(getIsAuthenticated);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLoginError = () => setError('Error logging in. Please try again.');

  const handleAcceptedGoogleAuth = async (res: any) => {
    if (isLoading || isAuthLoading) return;
    setIsLoading(true);
    try {
      const accessToken = res.access_token;
      const userInfoEndpoint = 'https://www.googleapis.com/oauth2/v3/userinfo';

      // Fetch user information to get the ID token
      const userInfoResponse = await fetch(userInfoEndpoint, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!userInfoResponse.ok) {
        throw new Error('Failed to fetch user information');
      }

      const userInfo = await userInfoResponse.json();
      const idToken = userInfo.id_token;
      console.log(userInfo, res);

      const params = {
        credential: userInfo.id_token ?? res.credential,
        profileObj: res.profileObj ?? {},
      };
      const result = await api.googleLogin(params);
      saveToken(result.package.token as string);
      dispatch(setUserInfo(result.package));

      dispatch(fetchUserInfo());
      router.push('/');
      window.location.reload();
    } catch (error) {
      handleGoogleLoginError();
      analytics.authPageGogleLoginError(error as Error);
    } finally {
      setIsLoading(false);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: handleAcceptedGoogleAuth,
    onError: handleGoogleLoginError,
    scope: 'openid',
    flow: 'auth-code',
  });

  useGoogleOneTapLogin({
    onSuccess: handleAcceptedGoogleAuth,
    onError: handleGoogleLoginError,
    disabled: (isLoading || isAuthLoading) && isAuthenticated,
  } as any);

  const _handleLogin = useCallback(() => {
    googleLogin();
  }, [googleLogin]);

  useEffect(() => {
    if (getToken() && !isAuthLoading) {
      dispatch(fetchUserInfo());
      router.push('/');
    }
  }, [dispatch, isAuthLoading, router]);

  return (
    <RootBox width='100%'>
      <LoadingBackdrop loading={isLoading || isAuthLoading}>
        {error && (
          <AlertBars.Base severity='error' sx={{ mb: 2 }}>
            {error}
          </AlertBars.Base>
        )}
        <GoogleLoginButton
          startIcon={<BsGoogle />}
          fullWidth
          isLoading={isAuthLoading || isAuthenticated}
          disableElevation
          onClick={_handleLogin}
        >
          Login with Google
        </GoogleLoginButton>
      </LoadingBackdrop>
    </RootBox>
  );
}

export default ProvideGoogleLogin;

const RootBox = styled(Box)`
  & div[role='button'] {
    padding: 1rem;
  }
`;

const GoogleLoginButton = styled(ButtonWithLoader)`
  border-radius: 0.6rem;
  background-color: #fe432ae9;
  text-transform: none;
  svg {
    color: white;
  }
`;

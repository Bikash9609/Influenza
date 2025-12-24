import React, { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import Loader from '../components/Loader';
import {
  getIsAuthLoading,
  getIsAuthenticated,
  setToken,
  setUserInfo,
} from '../features/auth/authSlice';

const withAuthentication =
  (Component: React.ComponentClass) =>
  (props: React.PropsWithChildren<WithAuthenticationProps>) => {
    const dispatch = useDispatch();
    const isAuthLoading = useSelector(getIsAuthLoading);
    const isAuthenticated = useSelector(getIsAuthenticated);

    useEffect(() => {
      if (props.user && !isAuthenticated) {
        dispatch(setUserInfo(props.user));
        dispatch(setToken(props.token));
      }
    }, [dispatch, isAuthenticated, props]);

    return isAuthLoading ? <Loader fullScreen /> : <Component {...props} />;
  };

export default withAuthentication;

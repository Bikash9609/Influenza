import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { getIsAuthenticated } from '@features/auth/authSlice';

const AuthRedirect = () => {
  const { state } = useLocation();
  const isUserLogged = useSelector(getIsAuthenticated);

  if (isUserLogged) {
    return <Navigate to={state?.from ?? '/'} />;
  }
  return <Outlet />;
};

export default AuthRedirect;

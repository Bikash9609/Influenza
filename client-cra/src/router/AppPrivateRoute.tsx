import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

import { AppRoutePaths } from '@constants/appRoutes';
import { getIsAuthenticated } from '@features/auth/authSlice';

const AppPrivateRoute = () => {
  const isUserLogged = useSelector(getIsAuthenticated);

  if (isUserLogged) {
    return <Outlet />;
  } else {
    return <Navigate to={AppRoutePaths.auth} />;
  }
};

export default AppPrivateRoute;

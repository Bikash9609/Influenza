import { useMemo } from 'react';

import { useQueryClient } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import { ErrorBoundary } from '@components/ErrorBoundary';
import { Layout } from '@components/Layout/Layout';
import { getIsAuthLoading, getIsAuthenticated } from '@features/auth/authSlice';
import { layoutLoaders } from '@loaders/index';

import AppPrivateRoute from './AppPrivateRoute';
import appFrameRoutes from './routeObjects/appFrameRoutes';
import frulowRoutes from './routeObjects/frulowRoutes';
import publicRoutes from './routeObjects/publicRoutes';

function AppRouter() {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const isAuthLoading = useSelector(getIsAuthLoading);
  const isAuthenticated = useSelector(getIsAuthenticated);

  const router = useMemo(
    () =>
      createBrowserRouter([
        {
          errorElement: <ErrorBoundary />,
          element: <Layout />,
          loader: layoutLoaders.verifyUserAuth(dispatch, {
            allowUserFetch: !isAuthLoading && !isAuthenticated,
          }),
          children: [
            {
              /**
               * ALL ROUTES WITH AUTH REQUIRED
               */
              element: <AppPrivateRoute />,
              children: [
                // ...appFrameRoutes,
                /**
                 * SINCE THIS PROJECT IS COPY OF FRULOW. TO BE DISCARDED LATER
                 */
                // ...frulowRoutes({ queryClient }).private,
              ],
            },
          ],
        },
        /**
         * ALL PUBLIC ROUTES
         */
        ...publicRoutes,
        ...appFrameRoutes,
      ]),
    [dispatch, isAuthLoading, isAuthenticated]
  );

  return <RouterProvider router={router} />;
}

export default AppRouter;

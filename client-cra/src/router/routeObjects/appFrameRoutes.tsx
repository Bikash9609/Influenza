import { lazy } from 'react';

import { RouteObject } from 'react-router-dom';

import { AppRoutePaths } from '@constants/appRoutes';

import { LazyRoute } from '../LazyRoute';

const ListAppPage = lazy(() => import('@pages/ListApp'));
const AdsListingPage = lazy(() => import('@pages/AdsListing'));
const AppFrame = lazy(() => import('@components/AppFrame/AppFrame'));
const DashboardPage = lazy(() => import('@pages/Dashboard'));

// With App Frame
export default [
  {
    element: <AppFrame />,
    children: [
      {
        path: AppRoutePaths.list.index,
        children: [
          {
            index: true,
            element: (
              <LazyRoute>
                <AdsListingPage />
              </LazyRoute>
            ),
          },
          {
            path: AppRoutePaths.list.byId({ id: ':id' }),
            element: (
              <LazyRoute>
                <AdsListingPage />
              </LazyRoute>
            ),
          },
          {
            path: AppRoutePaths.list.new,
            element: (
              <LazyRoute>
                <ListAppPage />
              </LazyRoute>
            ),
          },
        ],
      },
      { path: AppRoutePaths.dashboard.index, element: <DashboardPage /> },
    ],
  },
] as RouteObject[];

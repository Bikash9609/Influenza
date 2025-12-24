import { lazy } from 'react';

import { RouteObject } from 'react-router-dom';

import { AppRoutePaths } from '@constants/appRoutes';

import { LazyRoute } from '../LazyRoute';

const AuthPage = lazy(() => import('@pages/Auth'));
const TermsPage = lazy(() => import('@pages/TermsAndConditions'));
const UserGuidelinesPage = lazy(() => import('@pages/UserGuidelines'));
const PrivacyPolicyPage = lazy(() => import('@pages/PrivacyPolicy'));

// With App Frame
export default [
  {
    path: AppRoutePaths.auth,
    element: (
      <LazyRoute>
        <AuthPage />
      </LazyRoute>
    ),
  },
  {
    path: AppRoutePaths.termsAndConditions,
    element: (
      <LazyRoute>
        <TermsPage />
      </LazyRoute>
    ),
  },
  {
    path: AppRoutePaths.userGuidelines,
    element: (
      <LazyRoute>
        <UserGuidelinesPage />
      </LazyRoute>
    ),
  },
  {
    path: AppRoutePaths.privacy,
    element: (
      <LazyRoute>
        <PrivacyPolicyPage />
      </LazyRoute>
    ),
  },
] as RouteObject[];

import { useMemo } from 'react';

import { matchRoutes } from 'react-router-dom';

import { AppRoutePaths, AppRouterFullPath } from '@constants/appRoutes';

import useRouter from './useRouter';

const RoutesWithoutBottomNav = [
  AppRoutePaths.chat + '?thread_id',
  AppRouterFullPath['project.create'],
];

export function useAppbarConfig() {
  const { pathname } = useRouter();

  const matched = useMemo(() => {
    const matches = matchRoutes(
      RoutesWithoutBottomNav.map((item) => ({ path: item })),
      pathname
    );
    return matches?.length;
  }, [pathname]);

  return { hide: matched };
}

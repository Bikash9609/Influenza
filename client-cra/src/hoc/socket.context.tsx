import { PropsWithChildren, createContext, useContext, useMemo } from 'react';

import { useSelector } from 'react-redux';

import { getUserToken } from '@features/auth/authSlice';
import { useStatsWorker } from 'workers/stats/useStatsWorker';

const SocketContext = createContext<{
  isLoaded?: boolean;
  isLoading?: boolean;
  online?: boolean;
  unreadCount?: number;
  unreadNotif?: number;
  latestAcceptedBids?: number;
}>({});

export const SocketProvider = ({ children }: PropsWithChildren) => {
  const token = useSelector(getUserToken);

  const { stats } = useStatsWorker({ enabled: !!token });

  const values = useMemo(
    () => ({
      unreadCount: stats.unreadCount,
      isLoaded: !!stats,
      isLoading: !stats,
      online: stats.online,
      unreadNotif: stats.unreadNotif,
      latestAcceptedBids: stats.latestAcceptedBids,
    }),
    [stats]
  );

  return <SocketContext.Provider value={values}>{children}</SocketContext.Provider>;
};

export const useSocketContext = () => useContext(SocketContext);

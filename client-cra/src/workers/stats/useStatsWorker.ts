import React from 'react';

import { UpdateUserStatusResponse } from '@features/chat/api';

import axios from '../../_axios';

interface Stats {
  unreadCount: number;
  unreadNotif: number;
  online: boolean;
  latestAcceptedBids: number;
}

interface Props {
  enabled: boolean;
}

export function useStatsWorker({ enabled }: Props): { stats: Stats } {
  const [stats, setStats] = React.useState<Stats>({
    unreadCount: 0,
    online: false,
    unreadNotif: 0,
    latestAcceptedBids: 0,
  });

  React.useEffect(() => {
    if (!enabled) {
      return;
    }
    // Create the web worker
    const worker = new Worker(new URL('./stats.worker.js', import.meta.url));
    worker.postMessage({ config: { ...axios.config, url: '/user/stats' } });

    // Define the function to handle messages from the worker
    function handleWorkerMessage(event: MessageEvent<UpdateUserStatusResponse>) {
      const data = event.data;
      console.log('Received data from worker:', data);
      if (!data) {
        setStats({
          unreadCount: 0,
          online: false,
          unreadNotif: 0,
          latestAcceptedBids: 0,
        });
        return;
      }
      setStats({
        online: data.updated_status,
        unreadCount: data.unread_chat,
        unreadNotif: data.unread_notif,
        latestAcceptedBids: data.latest_accepted_bids,
      });
      // Update your React component's state or perform other actions with the data
    }

    // Listen for messages from the worker
    worker.onmessage = handleWorkerMessage;

    // Clean up the worker when the component unmounts
    return () => {
      worker.terminate();
    };
  }, [enabled]);

  return { stats };
}

export default useStatsWorker;

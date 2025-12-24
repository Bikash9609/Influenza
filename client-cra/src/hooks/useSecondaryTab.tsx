import React from 'react';

import { Badge, Typography } from '@mui/material';

import homeSecondaryTab from '@constants/homeSecondaryTab';
import { useSocketContext } from '@hoc/socket.context';

export function useSecondaryTab() {
  const { latestAcceptedBids } = useSocketContext();

  const tabsHeaders = React.useMemo(() => {
    return homeSecondaryTab.map((item) => {
      const title = (
        <Typography
          variant='body1'
          sx={{
            color: `rgba(255, 255, 255, 0.7)`,
            fontSize: '1rem',
            fontWeight: ({ typography }) => typography.fontWeightMedium,
          }}
        >
          {item.title}
        </Typography>
      );

      if (item.title === 'Your Bids') {
        return {
          ...item,
          title: (
            <Badge
              badgeContent={latestAcceptedBids?.toString()}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              color='error'
              invisible={latestAcceptedBids ? +latestAcceptedBids <= 0 : true}
            >
              {title}
            </Badge>
          ),
        };
      }
      return { ...item, title };
    });
  }, [latestAcceptedBids]);

  return { tabsHeaders };
}

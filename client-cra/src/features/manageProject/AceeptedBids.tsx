import React from 'react';

import { Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';

import queryKeys from '@constants/queryKeys';

import { getAcceptedBids } from './api';
import { BidsPanelProps } from './BidsPanel';
import ProjectBid from './ProjectBid';
import ProjectBidsSkeleton from './ProjectBidsSkeleton';

function AceeptedBids({ id, isProjectOwner, isActive }: BidsPanelProps) {
  const { data, isLoading } = useQuery(
    [queryKeys.getProjectAcceptedBids, { projectId: id }],
    () => getAcceptedBids({ project_id: id }),
    { refetchInterval: 30000, keepPreviousData: true }
  );

  if (isLoading) {
    return <ProjectBidsSkeleton />;
  }
  return (
    <Stack>
      {(!data?.package || data?.package?.length <= 0) && (
        <Stack>
          <Typography textAlign='center' color='GrayText'>
            No accepted bids
          </Typography>
        </Stack>
      )}
      {data?.package?.map((item) => (
        <ProjectBid
          disabled={!isActive}
          key={item.id}
          data={item}
          isProjectOwner={isProjectOwner}
          forceAccepted
        />
      ))}
    </Stack>
  );
}

export default AceeptedBids;

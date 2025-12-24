import React from 'react';

import { Box, Container, Stack, Typography } from '@mui/material';

import { DenseButton, ZeroState } from '@components/UI';
import FloatingProjectDetails from '@features/home/FloatingProjectDetails';

import { BidItem } from './Item';
import ItemSkeleton from './ItemSkeleton';
import { useManageBids } from './useManageBids';

export function ManageBidsContainer() {
  const {
    allBidsQuery,
    handleBidUpdate,
    handleMarkBidSeen,
    handleMarkAllBidsSeen,
    markAllBidSeenMutate,
  } = useManageBids();

  return (
    <Container maxWidth='lg' sx={{ py: 4 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: { xs: 'flex-start', md: 'space-between' },
        }}
      >
        <Typography variant='h6' gutterBottom mb={3}>
          Your Bids
          <Typography variant='body2' color='GrayText'>
            Manage all the bids you have placed
          </Typography>
        </Typography>

        {allBidsQuery.data?.hasUnseenBids && (
          <DenseButton isLoading={markAllBidSeenMutate.isLoading} onClick={handleMarkAllBidsSeen}>
            Mark all seen
          </DenseButton>
        )}
      </Stack>
      <Stack spacing={3}>
        {allBidsQuery.isLoading && <ItemSkeleton />}

        {!allBidsQuery.isLoading &&
        allBidsQuery.data?.package &&
        allBidsQuery.data?.package?.length > 0 ? (
          allBidsQuery.data?.package?.map((item) => (
            <BidItem
              data={item}
              key={item.id}
              onBidUpdate={handleBidUpdate}
              onSeen={handleMarkBidSeen}
            />
          ))
        ) : (
          <Box mt={3}>
            <ZeroState title='No Bids' sub='Start bidding on projects to see them here' />
          </Box>
        )}
      </Stack>
      <FloatingProjectDetails />
    </Container>
  );
}

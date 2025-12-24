import React, { useRef, useState } from 'react';

import { Box, Chip, Pagination, Stack, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { capitalize, startCase } from 'lodash';

import queryKeys from '@constants/queryKeys';
import { useCalcWidth } from '@hooks/useCalcWidth';
import usePaginationHandler from '@hooks/usePagination';

import API from './api';
import { BidsPanelProps } from './BidsPanel';
import ProjectBid from './ProjectBid';
import ProjectBidsSkeleton from './ProjectBidsSkeleton';

type Sort = 'low-to-high' | 'high-to-low';

function ProjectBids({ id, isProjectOwner, isActive }: BidsPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [totalBids, setTotalBids] = useState<number>(0);
  const [sort, setSort] = useState<Sort | null>(null);

  const paginationWidth = useCalcWidth({ percent: 50 });

  const scrollToContainerTop = () => {
    if (containerRef.current && totalBids) {
      containerRef.current.scrollIntoView({
        behavior: 'auto',
        block: 'nearest',
        inline: 'nearest',
      });
    }
  };

  const { currentPage, onPageChange, totalPages, actualCurrentPageValue } = usePaginationHandler({
    pageSize: 20,
    totalCount: totalBids,
    onAfterPageChange() {
      if (totalBids) scrollToContainerTop();
    },
  });

  const { isLoading, isRefetching, data, refetch } = useQuery(
    [queryKeys.getProjectBids, { id, actualCurrentPageValue, sort }],
    () => API.getBidByProjectWithUserDetails(id, actualCurrentPageValue, sort as Sort),
    {
      onSuccess: (data) => {
        if (data.package && !totalBids) {
          setTotalBids(data.package.count);
        }

        setTimeout(() => scrollToContainerTop(), 50);
      },
      refetchInterval: 30000,
      keepPreviousData: true,
    }
  );

  const handleSortChange = (type: Sort, isRemove?: boolean) => {
    setSort(() => (isRemove ? null : type));
  };

  if (isLoading || (isRefetching && totalBids <= 0)) return <ProjectBidsSkeleton />;

  if (totalBids <= 0)
    return (
      <Stack>
        <Typography textAlign='center' color='GrayText'>
          No bidder yet
        </Typography>
      </Stack>
    );

  return (
    <Stack>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        justifyContent='space-between'
        spacing={1}
        sx={{
          p: 2,
          pt: 0,
          mb: 2,
          borderRadius: 8,
        }}
        ref={containerRef}
      >
        <Typography
          variant='body1'
          sx={{
            fontWeight: '600',
          }}
        >
          {`${totalBids} Total Bid`}

          <Typography
            variant='body2'
            sx={{ fontWeight: '600', fontSize: '0.9rem', color: 'GrayText' }}
          >{`(Page ${currentPage} of ${totalPages})`}</Typography>
        </Typography>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='flex-end'
          spacing={1}
          sx={{ mt: { xs: 2, md: 0 } }}
        >
          <Typography variant='overline' sx={{ mr: 1, fontWeight: 700 }}>
            Sort by
          </Typography>
          {['low-to-high', 'high-to-low'].map((item) => (
            <Chip
              variant='outlined'
              label={startCase(capitalize(item))}
              key={item}
              onClick={() => handleSortChange(item as Sort)}
              onDelete={sort === item ? () => handleSortChange(item as Sort, true) : undefined}
            />
          ))}
        </Stack>
      </Stack>

      <Box sx={{ pb: 10 }}>
        {data?.package?.rows?.map((item) => (
          <ProjectBid
            data={item}
            key={item.id}
            afterAcceptBid={refetch}
            isProjectOwner={isProjectOwner}
            disabled={!isActive}
          />
        ))}
      </Box>

      {totalBids > 0 && (
        <Stack
          alignItems='flex-end'
          py={2}
          sx={{
            position: ['static', 'static', 'fixed'],
            bottom: 0,
            width: ['100%', '100%', '31.5em'],
            left: [0, 0, paginationWidth],
            zIndex: 11,
            bgcolor: '#f7f7f7c4',
            backdropFilter: 'blur(3px)' /* Add blur effect */,
          }}
        >
          <Pagination
            color='primary'
            variant='text'
            size='large'
            disabled={isRefetching}
            count={totalPages}
            page={currentPage}
            onChange={(_e, page) => onPageChange(page)}
          />
        </Stack>
      )}
    </Stack>
  );
}

export default ProjectBids;

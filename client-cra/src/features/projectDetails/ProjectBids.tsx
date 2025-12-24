import { useRef, useState } from 'react';

import { Box, Button, Pagination, Stack, Typography } from '@mui/material';

import useApiRequest from '@hooks/useApiRequest';
import usePagination from '@hooks/usePagination';
import useRouter from '@hooks/useRouter';

import API from './api';
import Bid from './Bid';
import NoBidsAvailable from './NoBidsAvailable';
import ProjectBidsSkeleton from './ProjectBidsSkeleton';
import AddBid from '../manageProject/AddBid';

export interface ProjectBidProps {
  id: string;
  disableBidAdd?: boolean;
}

function ProjectBids({ id, disableBidAdd }: ProjectBidProps) {
  const { push } = useRouter();
  const [totalBids, setTotalBids] = useState<number>(0);
  const [bids, setBids] = useState<Bid[][]>([]);
  const bidViewRef = useRef<HTMLDivElement>(null);

  const { isLoading, refetch } = useApiRequest(
    () => API.getBidByProject(id, actualCurrentPageValue),
    {
      onSuccess(result) {
        setBids((prev) => {
          const updated = [...prev, result.package?.rows ?? []];
          return updated;
        });
        setTotalBids(result.package?.count ?? 0);
      },
    }
  );

  const { currentPage, onPageChange, totalPages, actualCurrentPageValue } = usePagination({
    pageSize: 20,
    totalCount: totalBids,
    onAfterPageChange: async (currentPage) => {
      if (bidViewRef.current && bids.length) {
        bidViewRef.current.scrollIntoView({
          inline: 'start',
          block: 'start',
          behavior: 'smooth',
        });
      }
      if (!bids[currentPage]) await refetch();
    },
  });

  const handleHighlightAddBidForm = () => {
    push({ hash: 'add-bid-form' });
  };

  return (
    <Stack sx={{ mr: 0.2, mt: 2 }}>
      <Stack
        direction='row'
        alignItems='flex-start'
        justifyContent='space-between'
        spacing={2}
        ref={bidViewRef}
      >
        <Box width='40%'>
          {disableBidAdd ? (
            'You cannot add bid on your own project'
          ) : (
            <AddBid id={id} afterAdd={refetch} />
          )}
        </Box>

        <Box width='60%'>
          {isLoading ? (
            <ProjectBidsSkeleton />
          ) : (
            <>
              <BidsView
                bids={
                  bids.length > 0 && bids[actualCurrentPageValue]
                    ? bids[actualCurrentPageValue]
                    : []
                }
                handleHighlightAddBidForm={handleHighlightAddBidForm}
                isLoading={isLoading}
                totalBids={totalBids}
                pageInfo={{ page: currentPage, total: totalPages }}
              />
              {totalBids > 0 && (
                <Stack alignItems='center' justifyContent='flex-end'>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(_e, page) => page > 0 && onPageChange(page)}
                    variant='outlined'
                    shape='rounded'
                    sx={{ py: 2 }}
                  />
                </Stack>
              )}
            </>
          )}
        </Box>
      </Stack>
    </Stack>
  );
}

export default ProjectBids;

interface BidsViewProps {
  isLoading: boolean;
  bids: Bid[];
  totalBids: number;
  handleHighlightAddBidForm: () => void;
  pageInfo: {
    page: number;
    total: number;
  };
}

function BidsView({
  bids,
  pageInfo,
  isLoading,
  totalBids,
  handleHighlightAddBidForm,
}: BidsViewProps) {
  return !isLoading && bids.length <= 0 ? (
    <NoBidsAvailable />
  ) : (
    <Box>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='space-between'
        sx={{
          mb: 3,
          p: 3,
          py: 2,
          borderBottom: `1px solid #eee`,
          bgcolor: 'background.paper',
        }}
      >
        <Stack direction='column'>
          <Typography
            variant='body1'
            sx={{
              fontWeight: 600,
              fontSize: '1.5rem',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            Bids{' '}
            <Typography
              variant='body1'
              sx={{
                fontWeight: 600,
                fontSize: '1.3rem',
                color: 'GrayText',
                ml: 0.8,
              }}
            >
              ({totalBids})
            </Typography>
          </Typography>

          {pageInfo.page > 0 && pageInfo.total > 0 && (
            <Typography
              variant='body2'
              sx={{
                fontWeight: 600,
                alignItems: 'center',
                color: 'GrayText',
              }}
            >
              {`Page ${pageInfo.page} of ${pageInfo.total}`}
            </Typography>
          )}
        </Stack>

        <Button variant='outlined' onClick={handleHighlightAddBidForm}>
          Add bid
        </Button>
      </Stack>

      {bids.map((item) => (
        <Bid
          key={item.id}
          data={item}
          actions={[
            {
              name: 'report',
              action: () => undefined,
              buttonProps: {
                color: 'error',
              },
            },
          ]}
        />
      ))}
    </Box>
  );
}

import SearchIcon from '@mui/icons-material/Search';
import { Pagination, Stack, SxProps, Typography } from '@mui/material';

import SearchItem from '@components/SearchItem';
import { Container, ZeroState } from '@components/UI';
import JobsSkeleton from '@components/UI/JobsSkeleton';
import queryKeys from '@constants/queryKeys';
import useRouter from '@hooks/useRouter';

import API from './api';
import { BottomFilterDrawer } from './BottomFilterDrawer';
import Styled from './customStyles';
import Filters from './Filters';
import FloatingProjectDetails from './FloatingProjectDetails';
import useHome from './useProjetSuggestion';

export const commonSx: SxProps = {
  px: { xs: 2, md: 0 },
};

function HomeContainer() {
  const { queryEntries } = useRouter();
  const {
    appliedFilters,
    filters,
    handleKeywordChange,
    jobs,
    onFilterItem,
    onRemoveFilter,
    total,
    setPage,
    page,
    jobsQuery,
    keyword,
  } = useHome({
    queryFn: API.getProjectSuggestions,
    queryKey: queryKeys.getProjectSuggestions,
  });

  const filter = (
    <Filters
      isLoading={jobsQuery.isFetching && !appliedFilters.skills}
      appliedFilters={appliedFilters}
      filters={filters}
      onFilterItem={onFilterItem}
      onRemoveFilter={onRemoveFilter}
    />
  );

  return (
    <Container maxWidth='lg' sx={{ py: 4 }}>
      <Typography variant='h4' gutterBottom sx={commonSx}>
        Latest
        <Typography variant='body1' color='GrayText'>
          Trending job&apos;s for you
        </Typography>
      </Typography>

      <Stack
        direction='row'
        width={{ xs: '100%', md: '70%' }}
        mb={5}
        sx={commonSx}
        spacing={{ xs: 1, md: 0 }}
      >
        <Styled.Search sx={{ width: { xs: '90%', md: '100%' } }}>
          <Styled.SearchIconWrapper>
            <SearchIcon />
          </Styled.SearchIconWrapper>
          <Styled.StyledInputBase
            onChange={handleKeywordChange}
            placeholder={`Search jobs...`}
            inputProps={{ 'aria-label': 'search' }}
          />
        </Styled.Search>
        <BottomFilterDrawer>{filter}</BottomFilterDrawer>
      </Stack>

      <Stack direction={['column', 'column', 'row']}>
        <Stack spacing={{ xs: 1, md: 2 }} maxWidth='md' width='100%'>
          {jobsQuery.isFetching ? (
            <JobsSkeleton />
          ) : (
            <>
              {jobs.map((item) => (
                <SearchItem key={item.id} data={item} linkTo={{ search: `ppi=${item.id}` }} />
              ))}
              {jobs.length <= 0 && (
                <ZeroState
                  title='No Results'
                  sub={keyword ? 'Try searching something else' : 'No items to show'}
                />
              )}
            </>
          )}
        </Stack>
        <Stack
          px={[0, 0, 2]}
          minWidth='30%'
          sx={{
            width: '30%',
            maxWidth: '30%',
            mt: 0,
            display: { xs: 'none', md: 'flex' },
          }}
        >
          {filter}
        </Stack>
      </Stack>
      {!jobsQuery.isFetching && jobs.length > 0 && (
        <Stack py={4}>
          <Pagination
            count={total ?? 0}
            size='large'
            page={page}
            onChange={(_e, page) => {
              setPage(page);
            }}
          />
        </Stack>
      )}
      <FloatingProjectDetails
        prefills={
          jobs.length > 0
            ? (jobs.find((item) => +queryEntries.ppi === (item.id as unknown as number)) as any)
            : undefined
        }
      />
    </Container>
  );
}

export default HomeContainer;

import { Box, Stack, SxProps, Typography, styled, useMediaQuery, useTheme } from '@mui/material';
import { useMutation } from '@tanstack/react-query';

import SearchItem from '@components/SearchItem';
import { Option } from '@components/SearchItem/ActionsMenu';
import { Container, ZeroState } from '@components/UI';
import JobsSkeleton from '@components/UI/JobsSkeleton';
import MESSAGES from '@constants/messages';
import queryKeys from '@constants/queryKeys';
import Filters from '@features/home/Filters';
import FloatingProjectDetails from '@features/home/FloatingProjectDetails';
import useProjectSuggestion from '@features/home/useProjetSuggestion';
import { openNewTab } from '@helpers/router';
import { useConfirmBox } from '@hoc/confirm.context';
import useRouter from '@hooks/useRouter';
import useSnackbar from '@hooks/useSnackbar';

import * as API from './api';
import { moreOptions, postMorePopoverOptions } from './mappings';
import { HoverStackWrapper, SearchItemHoverActions } from './SearchItemHoverActions';

export const commonSx: SxProps = {
  px: { xs: 2, md: 0 },
};

function MyJobsContainer() {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const { queryEntries, query, push } = useRouter();
  const { askConfirm } = useConfirmBox();
  const { triggerSnack } = useSnackbar();
  const router = useRouter();

  const profileVisibilityMutate = useMutation(API.updatePostProfileLinksVisibility);

  const { appliedFilters, filters, jobs, onFilterItem, onRemoveFilter, jobsQuery } =
    useProjectSuggestion({
      queryFn: API.getMyJobs,
      disablePagination: true,
      queryKey: queryKeys.getMyProjects,
    });

  const onDeletePost = async (id: string) => {
    try {
      const confirmed = await askConfirm(
        'Mark project inactive?',
        'Are you sure you want to mark this project as inactive permanently? Once done, you cannot undo this action.'
      );
      if (!confirmed) return;

      // NO SONAR
      // const chat_confirmed = await askConfirm(
      //   'Delete Chat rooms?',
      //   <Typography variant='body2'>
      //     <strong>
      //       Making the project inactive will result in the deletion of all associated chat rooms.
      //     </strong>
      //     .
      //     <Typography variant='body2' sx={{ mt: 1 }}>
      //       Please note that chats conducted within the chat room will be preserved for a specific
      //       period, solely for safety reasons.
      //     </Typography>
      //   </Typography>,
      //   { descriptionProps: { variant: 'body2', whiteSpace: 'pre-line' } }
      // );
      // if (!chat_confirmed) return;
      await API.deleteJobPost(id);
      jobsQuery.refetch();
      triggerSnack({ title: 'Deactivated successfully!' });
    } catch (error: any) {
      console.log(error);
      triggerSnack({ title: error?.response?.data?.message || error.message });
    }
  };

  const openProjectDetails = (id: string) => {
    query.set('ppi', id);
    query.set('activeTab', '1');
    router.push({ search: query.toString() });
  };

  const onHoverItemClick = (item: Option, id: string) => {
    switch (item.title) {
      case moreOptions[0]:
        openNewTab(`/post-editor/${id}`);
        break;
      case moreOptions[1]:
        openProjectDetails(id);
        break;
      case moreOptions[2]:
        onDeletePost(id);
        break;

      default:
    }
  };

  const onMenuItemClick = (item: Option, id: string) => {
    switch (item.title) {
      case moreOptions[0]:
        openNewTab(`/post-editor/${id}`);
        break;
      case moreOptions[1]:
        openProjectDetails(id);
        break;
      case moreOptions[2]:
        onDeletePost(id);
        break;
      default: {
        if (item.title)
          profileVisibilityMutate.mutate(id, {
            onSuccess() {
              jobsQuery.refetch();
              triggerSnack({ title: MESSAGES.POST_UPDATED_SUCCESS_MESSAGE });
            },
            onError() {
              triggerSnack({ title: MESSAGES.ERROR.POST_UPDATE_FAILURE });
            },
          });
      }
    }
  };

  return (
    <Container maxWidth='lg' sx={{ py: 4 }}>
      <Stack direction='row' alignItems='flex-start' spacing={1} mb={3} sx={commonSx}>
        <Typography variant='h6' gutterBottom>
          My Projects
          <Typography variant='body2' color='GrayText'>
            Manage projects created by you
          </Typography>
        </Typography>
      </Stack>

      <Stack direction={['column', 'column', 'row']}>
        <Stack spacing={{ xs: 1, md: 2 }} maxWidth='md' width='100%'>
          {jobsQuery.isFetching ? (
            <JobsSkeleton />
          ) : (
            <>
              {jobs.map((item) => (
                <ItemBox width='100%' key={item.id} sx={{ position: 'relative' }}>
                  <SearchItem
                    bordered
                    data={item}
                    onItemClick={onMenuItemClick}
                    isProjectOwner
                    actionMenuProps={{
                      options: postMorePopoverOptions(item.show_profile_links, !item.is_active),
                    }}
                  />
                  {isMdUp && (
                    <SearchItemHoverActions
                      onClick={(v) => onHoverItemClick(v, item.id)}
                      allowDeactivate={item.is_active}
                    />
                  )}
                </ItemBox>
              ))}
              {jobs.length <= 0 && (
                <ZeroState
                  title='Nothing Found'
                  sub='Try creating some projects to see them here'
                />
              )}
            </>
          )}
        </Stack>
        <Stack
          minWidth='30%'
          px={[0, 0, 2]}
          sx={{
            width: { xs: '100%', md: '30%' },
            maxWidth: { xs: '100%', md: '30%' },
            mt: { xs: 2, md: 0 },
          }}
        >
          <Filters
            appliedFilters={appliedFilters}
            filters={filters}
            onFilterItem={onFilterItem}
            onRemoveFilter={onRemoveFilter}
          />
        </Stack>
      </Stack>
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

export default MyJobsContainer;

const ItemBox = styled(Box)`
  &:hover {
    ${HoverStackWrapper} {
      display: block;
    }
  }
`;

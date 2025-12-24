import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import queryKeys from '@constants/queryKeys';
import useRouter from '@hooks/useRouter';
import useSnackbar from '@hooks/useSnackbar';

import { getAllBids, markAllBidSeen, markBidSeen } from './api';

export function useManageBids() {
  const { push } = useRouter();
  const { triggerSnack } = useSnackbar();

  const queryClient = useQueryClient();

  const allBidsQuery = useQuery([queryKeys.getAllBids], getAllBids, {
    select(data) {
      if (!data?.package) return;
      return { ...data, hasUnseenBids: data.package.some((item) => !item.is_seen) };
    },
    staleTime: 120000,
  });

  const markBidSeenMutate = useMutation(markBidSeen);
  const markAllBidSeenMutate = useMutation(markAllBidSeen);

  const handleBidUpdate = (e: React.MouseEvent<HTMLElement>, id: string) => {
    e.stopPropagation();
    push({ search: `ppi=${id}&focusEdit=true&openEditForm=true` });
  };

  const handleMarkBidSeen = (bidId: number) => {
    markBidSeenMutate.mutate(
      { bidId },
      {
        onSuccess() {
          queryClient.setQueryData([queryKeys.getAllBids], {
            ...allBidsQuery.data,
            package: allBidsQuery.data?.package?.map((item) => {
              if (+bidId === +item.id) {
                return { ...item, is_seen: true };
              }
              return item;
            }),
          });
        },
        onError() {
          triggerSnack({ title: 'Error updating bid status' });
        },
      }
    );
  };

  const handleMarkAllBidsSeen = () => {
    markAllBidSeenMutate.mutate({} as never, {
      onSuccess() {
        queryClient.setQueryData([queryKeys.getAllBids], {
          ...allBidsQuery.data,
          package: allBidsQuery.data?.package?.map((item) => {
            return { ...item, is_seen: true };
          }),
        });
      },
      onError() {
        triggerSnack({ title: 'Error updating all bid status' });
      },
    });
  };

  return {
    allBidsQuery,
    markBidSeenMutate,
    markAllBidSeenMutate,
    handleBidUpdate,
    handleMarkBidSeen,
    handleMarkAllBidsSeen,
  };
}

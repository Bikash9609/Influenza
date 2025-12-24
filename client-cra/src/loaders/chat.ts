import queryKeys from '@constants/queryKeys';
import { getActiveChatRooms } from '@features/chat/api';

import { RouterLoaderFnWithQueryClient } from './types';

export const preloadActiveChatRooms: RouterLoaderFnWithQueryClient = (queryClient) => async () => {
  queryClient.prefetchQuery({
    queryKey: [queryKeys.getActiveChatRooms],
    queryFn: getActiveChatRooms,
  });
  return true;
};

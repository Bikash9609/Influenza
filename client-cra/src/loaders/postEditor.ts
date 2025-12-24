import { fetchPostPrefills } from '@features/postEditor/api';

import { RouterLoaderFn } from './types';

export const fetchExistingPostDetails: RouterLoaderFn = () => async (ctx) => {
  const result = await fetchPostPrefills(ctx.params.id as string);
  return result;
};

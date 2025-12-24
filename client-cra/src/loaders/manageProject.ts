import { redirect } from 'react-router-dom';

import { AppRoutePaths } from '@constants/appRoutes';
import { getProject } from '@features/projectDetails/api';

import { RouterLoaderFn } from './types';

export const fetchProjectDetails: RouterLoaderFn = () => async (ctx) => {
  const result = await getProject(ctx.params.id as string);
  if (!result.package) return redirect(AppRoutePaths.notFound);
  return result;
};

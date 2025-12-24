import { redirect } from 'react-router-dom';

import { AppRoutePaths } from '@constants/appRoutes';
import { fetchUserInfo } from '@features/auth/authSlice';
import { getToken } from '@helpers/index';

import { RouterLoaderFnWithDispatch } from './types';

export const verifyUserAuth: RouterLoaderFnWithDispatch<{ allowUserFetch?: boolean }> =
  (dispatch, args) => async (ctx) => {
    const token = getToken();
    const url = new URL(ctx.request.url);

    // if no token  && current path is auth page
    if (!token && url.pathname.endsWith(AppRoutePaths.auth)) return true;
    else if (!token) return redirect(AppRoutePaths.auth);

    // If already authenticated
    if (!args.allowUserFetch) return true;

    return dispatch(fetchUserInfo());
  };

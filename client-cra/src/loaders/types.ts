import { QueryClient } from '@tanstack/react-query';
import type { LoaderFunction } from 'react-router-dom';

import type { AppDispatch } from '@app/store';

export type RouterLoaderFnWithDispatch<T extends undefined | Record<string, any> = undefined> =
  T extends undefined
    ? (dispatch: AppDispatch) => LoaderFunction
    : (dispatch: AppDispatch, args: T) => LoaderFunction;

export type RouterLoaderFnWithQueryClient<T extends undefined | Record<string, any> = undefined> =
  T extends undefined
    ? (queryClient: QueryClient) => LoaderFunction
    : (queryClient: QueryClient, args: T) => LoaderFunction;

export type RouterLoaderFn<T extends undefined | Record<string, any> = undefined> =
  T extends undefined ? () => LoaderFunction : (args: T) => LoaderFunction;

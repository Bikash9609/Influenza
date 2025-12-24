import { useCallback, useEffect, useState } from 'react';

import { AxiosError } from 'axios';
import { get } from 'lodash';

export type ApiRequestResult<T> = {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  refetch: () => Promise<void>;
};

export type ApiRequestFunc<T> = () => Promise<T>;

export interface UseApiRequestOptions<T> {
  enabled: boolean;
  onSuccess: (data: T) => void;
  onError: (error: AxiosError) => void;
}

function useApiRequest<T>(
  apiRequestFunc: ApiRequestFunc<T>,
  options?: Partial<UseApiRequestOptions<T>>
): ApiRequestResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const makeApiRequest = useCallback(async () => {
    setIsLoading(true);
    try {
      if (process.env.NODE_ENV === 'development') {
        // Add a delay of 2 seconds in development mode
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }

      const response = await apiRequestFunc();
      setData(response);
      setError(null);
      if (options?.onSuccess) options.onSuccess(response);
    } catch (err: any) {
      setData(null);
      setError(err?.message || 'Unknown error occurred');
      if (options?.onError) options.onError(err);
    } finally {
      setIsLoading(false);
    }
  }, [apiRequestFunc, options]);

  useEffect(() => {
    if (!!get(options, 'enabled', true) && !data && !error && !isLoading) {
      makeApiRequest();
    }
  }, [options, data, error, isLoading, makeApiRequest]);

  return { data, error, isLoading, refetch: makeApiRequest };
}

export default useApiRequest;

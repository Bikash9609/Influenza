import { useMemo } from 'react';

import {
  NavigateOptions,
  Params,
  To,
  useLocation,
  useMatch,
  useNavigate,
  useParams,
} from 'react-router-dom';

export interface UseRouter {
  push: (to: To, options?: NavigateOptions) => void;
  replace: (to: To, options?: NavigateOptions) => void;
  pathname: string;
  query: URLSearchParams;
  params: Readonly<Params<string>>;
  match: typeof useMatch;
  queryEntries: Record<string, any>;
  goBack: (options?: NavigateOptions) => void;
}

const useRouter = (): UseRouter => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  const searchQuery = useMemo(() => {
    return new URLSearchParams(location.search);
  }, [location.search]);

  const queryEntries = useMemo(() => {
    // Create an empty object to store the query keys and values
    const queryParams: Record<string, string> = {};

    // Iterate over the entries of the URLSearchParams object
    for (const [key, value] of searchQuery.entries()) {
      // Add each key-value pair to the queryParams object
      queryParams[key] = value;
    }
    return queryParams;
  }, [searchQuery]);

  return {
    push: (to, options) => navigate(to, { preventScrollReset: true, ...options, replace: false }),
    replace: (to, options) => navigate(to, { preventScrollReset: true, ...options, replace: true }),
    pathname: location.pathname,
    query: searchQuery,
    queryEntries,
    params,
    match: useMatch,
    goBack: (options) => navigate(-1 as unknown as string, { ...options }),
  };
};

export default useRouter;

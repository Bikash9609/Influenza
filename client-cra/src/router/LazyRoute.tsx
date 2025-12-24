import { PropsWithChildren, Suspense } from 'react';

import Spinner from '@components/Loader';

export function LazyRoute({ children }: PropsWithChildren) {
  return <Suspense fallback={<Spinner centered />}>{children}</Suspense>;
}

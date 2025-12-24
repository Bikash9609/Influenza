import { QueryClientConfig } from '@tanstack/react-query';

export default {
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
} as QueryClientConfig;

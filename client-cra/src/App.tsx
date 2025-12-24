import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MacScrollbar } from 'mac-scrollbar';
import { Provider } from 'react-redux';
import SnackbarProvider from 'react-simple-snackbar';

import store from '@app/store';
import { SocketProvider } from '@hoc/socket.context';
import AppThemeProvider from '@libs/AppThemeProvider';
import reactQuery from '@libs/reactQuery';
import AppRouter from '@router/AppRouter';

import '@styles/globals.css';
import 'mac-scrollbar/dist/mac-scrollbar.css';

const queryClient = new QueryClient(reactQuery);

export default function App() {
  return (
    <MacScrollbar>
      <Provider store={store}>
        <AppThemeProvider>
          <SnackbarProvider>
            <QueryClientProvider client={queryClient}>
              <SocketProvider>
                <AppRouter />
              </SocketProvider>
            </QueryClientProvider>
          </SnackbarProvider>
        </AppThemeProvider>
      </Provider>
    </MacScrollbar>
  );
}

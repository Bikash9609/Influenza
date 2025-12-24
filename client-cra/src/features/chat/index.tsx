import { Suspense, lazy } from 'react';

import { Spinner } from '@components/UI';

import useChatResponsiveness from './useChatResponsiveness';

const ChatUiMdUp = lazy(() => import('./mdUp'));
const ChatUiMobile = lazy(() => import('./mobile'));

function ChatContainer() {
  const { isMdUp } = useChatResponsiveness();

  return <Suspense fallback={<Spinner />}>{isMdUp ? <ChatUiMdUp /> : <ChatUiMobile />}</Suspense>;
}

export default ChatContainer;

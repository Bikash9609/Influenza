import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import ChatContainer from '@features/chat';

const Chat = () => {
  return (
    <Page>
      <Helmet>
        <title>Chat | Frulow</title>
      </Helmet>
      <ChatContainer />
    </Page>
  );
};

export default Chat;

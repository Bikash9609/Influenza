import { useEffect } from 'react';

import { Helmet } from 'react-helmet-async';

import { NotificationPanel, useNotificationPanel } from '@components/NotificationPanel';
import Page from '@components/Page';

export const PostEditorPage = () => {
  const notifPanel = useNotificationPanel();

  useEffect(() => {
    notifPanel.handleNotificationsPanelOpen({ currentTarget: undefined } as any);
  }, []);

  return (
    <Page whiteBackground>
      <Helmet>
        <title>Notifications | Frulow</title>
      </Helmet>
      <NotificationPanel
        anchorEl={notifPanel.anchorEl}
        handleMenuClose={notifPanel.handleNotificationPanelClose}
        isMenuOpen
        onNotifClick={notifPanel.handleNotificationClick}
        data={notifPanel.notifQuery?.data?.package || []}
        isLoading={notifPanel.notifQuery.isLoading}
        staticView
        contentSxProps={{ width: '100%', height: '86dvh', overflowY: 'scroll' }}
      />
    </Page>
  );
};

export default PostEditorPage;

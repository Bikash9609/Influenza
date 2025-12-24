import React from 'react';

import { useMutation, useQuery } from '@tanstack/react-query';

import queryKeys from '@constants/queryKeys';
import useRouter from '@hooks/useRouter';

import { getAllNotifications, updateAllSeen } from './api';

export type NotifClickFunction = (
  type: NotificationType,
  details: NotificationContent['details']
) => void;

export function useNotificationPanel() {
  const { push } = useRouter();
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
  const [allowRefetch, setAllowRefetch] = React.useState(false);

  const notifSeenMutate = useMutation(updateAllSeen);

  const notifQuery = useQuery([queryKeys.getAllNotif], getAllNotifications, {
    refetchInterval: 60000,
    enabled: allowRefetch,
    onSuccess() {
      notifSeenMutate.mutate(undefined);
    },
  });

  const handleNotificationsPanelOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    if (!allowRefetch) setAllowRefetch(true);
  };

  const handleNotificationPanelClose = () => {
    setAnchorEl(null);
    setAllowRefetch(false);
  };

  const handleBidAddedNotifClick = (data: BidRecievedNotifProps) => {
    push(`/project/manage/${data.project.id}`);
  };

  const handleProjectRedirectNotifClick = (data: ProjectCreatedNotifProps) => {
    push(`/project/manage/${data.project.id}`);
  };

  const handleNewChatMessageNotifClick = (data: ChatMessageNotifProps) => {
    push(`chat?thread=${data.thread_id}`);
  };

  const handleNotificationClick: NotifClickFunction = (type, details) => {
    switch (type) {
      case 'bid_added':
        return handleBidAddedNotifClick(details as BidRecievedNotifProps);
      case 'project_created':
        return handleProjectRedirectNotifClick(details as ProjectCreatedNotifProps);
      case 'new_chat_message':
        return handleNewChatMessageNotifClick(details as ChatMessageNotifProps);
      case 'project_deleted':
      case 'new_bid_on_project':
        return;
    }
  };

  return {
    anchorEl,
    notifQuery,
    setAnchorEl,
    handleNotificationsPanelOpen,
    handleNotificationPanelClose,
    handleNotificationClick,
  };
}

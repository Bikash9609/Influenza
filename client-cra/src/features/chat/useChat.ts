import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useMutation, useQuery } from '@tanstack/react-query';
import { isEqual, uniqBy } from 'lodash';

import { useInterval } from '@app/hooks';
import queryKeys from '@constants/queryKeys';
import { getThreadUsersFromThread } from '@helpers/chat';
import { useConfirmBox } from '@hoc/confirm.context';
import { useSocketContext } from '@hoc/socket.context';
import useRouter from '@hooks/useRouter';
import useSnackbar from '@hooks/useSnackbar';
import useSocket from '@hooks/useSocket';

import {
  UpdateDeleteChatParams,
  getActiveChatRooms,
  getChatHistory,
  getThreadDetails,
  updateDeleteChat,
} from './api';
import { ChatMessageEvent, RecieverStatusEventResult } from './types';

function useChat() {
  const { askConfirm } = useConfirmBox();
  const { queryEntries, query, push } = useRouter();
  const { socket, isReconnecting } = useSocket();
  const { isLoaded, online } = useSocketContext();
  const { triggerSnack } = useSnackbar();

  const [activeThreadId, setActiveThreadId] = useState<undefined | string>(undefined);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null); // Add typing timeout ref
  const [lastCursor, setLastCursor] = useState<null | string>(null);
  const [fetchedAfter, setFetchedAfter] = useState<null | string>(null);
  const [messages, setMessages] = useState<Chat[]>([]);
  const [ownerId, setOwnerId] = useState<string | number | null>(null);
  const [chatHeader, setChatHeader] = useState<Pick<
    UserInfo,
    'first_name' | 'last_name' | 'id' | 'profile_pic_url' | 'profile_urls'
  > | null>(null);

  const [recieverStatus, setRecieverStatus] = useState<ProfileActivityStatus | null>(null);

  const deleteMutate = useMutation(updateDeleteChat);

  const getActiveChatRoomsQuery = useQuery([queryKeys.getActiveChatRooms], () =>
    getActiveChatRooms()
  );

  const handleChatDelete = useCallback(
    async (params: UpdateDeleteChatParams) => {
      const confirm = await askConfirm(
        'Are you sure you want to permanently delete this chat?',
        'This action is irreversible'
      );

      if (!confirm) return;

      deleteMutate.mutate(params, {
        onSuccess() {
          getActiveChatRoomsQuery.refetch();
          if (activeThreadId === params.threadId) setActiveThreadId(undefined);
        },
        onError() {
          triggerSnack({ title: 'Error deleting chat. Please try again' });
        },
      });
    },
    [activeThreadId, askConfirm, deleteMutate, getActiveChatRoomsQuery, triggerSnack]
  );

  const handleGetRecieverStatus = useCallback(
    (token: string) => {
      socket?.emit('reciever_status', {
        token,
      });
    },
    [socket]
  );

  const threadQuery = useQuery(
    [queryKeys.getChatRoom, { activeThreadId }],
    () => getThreadDetails({ threadId: activeThreadId as string }),
    {
      enabled: !!(activeThreadId && socket),
      onSuccess: (data) => {
        const { project, is_chat_owner, receiver } = data.package;
        const projectOwner = project.user.id;
        setChatHeader(() => {
          return is_chat_owner ? receiver : project.user;
        });

        setOwnerId(projectOwner);

        if (socket) {
          handleGetRecieverStatus(data.package.token);

          socket.emit('owner_message_seen', {
            token: data.package.token,
            thread_id: data.package.id,
          });
        }
      },
    }
  );

  const retainOldChatsQuery = useQuery(
    [queryKeys.getOldChats, { cursor: fetchedAfter, activeThreadId }],
    () => getChatHistory({ threadId: activeThreadId as string, cursor: fetchedAfter }),
    {
      enabled: !!(threadQuery.isFetched && activeThreadId),
      onSuccess(data) {
        if (lastCursor) query.set('scroll_to', lastCursor.toString());

        if (data.package?.rows?.length) {
          if (messages.length && messages[0].id <= data.package.rows[0].id) return;

          if (data.package.count > data.package.size && data.package.count > messages.length) {
            setLastCursor(data.package.rows[0].id.toString());
          }
          setMessages((prev) => [...data.package.rows, ...prev]);
        }

        // If total items already fetched
        if (+data?.package?.count <= messages.length + data?.package?.rows?.length) {
          setLastCursor(null);
        }

        if (lastCursor) {
          push({ search: query.toString() });
        }
      },
    }
  );

  useEffect(() => {
    const threadId = (queryEntries.thread ?? '') as string;
    if (isLoaded && threadId && !isEqual(activeThreadId, threadId)) {
      setActiveThreadId(threadId);
      setMessages([]);
      setRecieverStatus(null);
      setFetchedAfter(null);
      setLastCursor(null);
    }
  }, [activeThreadId, isLoaded, queryEntries.thread]);

  const handleBidAccepted = async () => {
    await threadQuery.refetch();
  };

  const handleMessageSeen = useCallback(() => {
    if (socket && threadQuery.data?.package?.token)
      socket.emit('owner_message_seen', {
        token: threadQuery.data.package.token,
        thread_id: threadQuery.data.package.id,
      });
  }, [socket, threadQuery]);

  useEffect(() => {
    if (!isLoaded) return;
    if (socket) {
      socket.on('chat_sent', (result: Chat) => {
        setMessages((prev) => {
          const updated = [...prev, result];
          return uniqBy(updated, 'id');
        });
      });

      socket.on('new_chat', (result: Chat) => {
        if (+result.chat_room_id === (activeThreadId ? +activeThreadId : 0)) {
          setMessages((prev) => {
            const updated = [...prev, result];
            return uniqBy(updated, 'id');
          });
          handleMessageSeen();
        }
      });

      socket.on('reciever_status', (result: RecieverStatusEventResult) => {
        let status: ProfileActivityStatus = result.isOnline ? 'Online' : 'Offline';
        if (result.isTyping) status = 'Typing...';
        setRecieverStatus(status);
      });

      socket.on('owner_message_seen', () => {
        socket.emit('owner_unread_count'); // Get unread msg count
        setMessages((prev) => prev.map((item) => ({ ...item, seen_status: true })));
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, isLoaded, activeThreadId]);

  const handleFireNewMessage = (data: Pick<ChatMessageEvent, 'message' | 'sentAt'>) => {
    if (socket && threadQuery.data) {
      handleMessageSeen();
      socket.emit('chat', {
        ...data,
        threadId: activeThreadId,
        token: threadQuery.data.package.token,
      } as ChatMessageEvent);
    }
  };

  const handleRetainChatHistory = () => {
    setFetchedAfter(lastCursor);
  };

  const ownerDetails = useMemo(() => {
    if (!threadQuery.data) return null;
    const { receiver, sender } = getThreadUsersFromThread(threadQuery.data.package);

    return { user: sender, receiver: receiver };
  }, [threadQuery]);

  const handleUserTyping = () => {
    if (socket && threadQuery.data) {
      handleMessageSeen();
      socket.emit('owner_status', {
        status: 'Typing...',
        token: threadQuery.data.package.token,
      });
    }

    // Set typing timeout to reset status to "Online" after 5 seconds
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
      if (socket && threadQuery.data)
        socket.emit('owner_status', {
          status: 'Online',
          token: threadQuery.data.package.token,
        });
    }, 5000);
  };

  useInterval(
    () => {
      if (socket && threadQuery.data) {
        handleMessageSeen();
        handleGetRecieverStatus(threadQuery.data.package.token);
      }
    },
    10000,
    [threadQuery, handleGetRecieverStatus, handleMessageSeen]
  );

  return {
    isReconnecting,
    threadQuery,
    handleFireNewMessage,
    messages,
    activeThreadId,
    retainOldChatsQuery,
    lastCursor,
    ownerId,
    chatHeader,
    getActiveChatRoomsQuery,
    isOnline: online,
    recieverStatus,
    onLoadChatHistory: handleRetainChatHistory,
    ownerDetails,
    handleUserTyping,
    handleBidAccepted,
    setActiveThreadId,
    handleChatDelete,
  };
}

export default useChat;

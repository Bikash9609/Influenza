import { useCallback, useEffect, useRef, useState } from 'react';

import { useSelector } from 'react-redux';
import io, { Socket } from 'socket.io-client';
import useSound from 'use-sound';

import { useInterval } from '@app/hooks';
import PlaySoundTone from '@assets/tunes/ping-contact-cinematic-trailer-sound-effects-124764.mp3';
import { socketBaseUrl, socketPath } from '@constants/index';
import { getUserToken } from '@features/auth/authSlice';
import { getToken } from '@helpers/index';

function useSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const socketRef = useRef<Socket | null>(null);

  const userToken = useSelector(getUserToken);
  const [isReconnecting, setIsReconnecting] = useState<boolean>(false);

  const [play] = useSound(PlaySoundTone, { volume: 0.4 });

  const handleDisconnect = useCallback(() => {
    console.log(`Socket disconnected: ${socketRef.current?.id}`);
    console.log('disconnected');
    setSocket(null);

    setIsReconnecting(true);
  }, []);

  const handleConnect = useCallback(() => {
    console.log(`Socket connected: ${socketRef.current?.id}`);
    setSocket(socketRef.current);
    socketRef.current?.emit('owner_unread_count');
    setIsReconnecting(false);
  }, [socketRef]);

  const handleNewChat = useCallback(() => {
    if (document.hidden) play();
  }, [play]);

  const handleReload = useCallback(() => {
    setSocket(socketRef.current);
    setIsReconnecting(false);
  }, []);

  useEffect(() => {
    if ((!userToken && !getToken()) || getToken() === 'null') return;

    const newSocket = io(socketBaseUrl as string, {
      query: {
        token: userToken || getToken(),
      },
      autoConnect: true,
      path: socketPath,
    });
    socketRef.current = newSocket;

    newSocket.on('connect', handleConnect);
    newSocket.on('new_chat', handleNewChat);
    newSocket.on('disconnect', handleDisconnect);
    newSocket.on('reload', handleReload);

    return () => {
      newSocket.disconnect();
      newSocket.off('connect', handleConnect);
      newSocket.off('new_chat', handleNewChat);
      newSocket.off('disconnect', handleDisconnect);
      newSocket.off('reload', handleReload);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userToken]);

  useInterval(() => socket?.emit('owner_unread_count'), 60000, [socket]);

  return { socket: socket, isLoaded: !!socketRef.current, isReconnecting };
}

export default useSocket;

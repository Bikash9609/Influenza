import React, { useEffect, useRef, useState } from 'react';

import io, { Socket } from 'socket.io-client';

import { getToken } from '@helpers/index';

interface ChatMessage {
  id: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

interface ChatProps {
  userId: string;
}

interface SocketProps {
  socket: Socket | null;
}

const withSocket = <P extends object>(Component: React.ComponentType<P & SocketProps>) => {
  const WithSocket: React.FC<P & ChatProps> = (props) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [socket, setSocket] = useState<Socket | null>(null);
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
      // Connect to socket server
      const newSocket = io('http://localhost:3500', {
        query: {
          token: getToken(),
        },
      });
      socketRef.current = newSocket;

      // Set up socket event listeners
      newSocket.on('connect', () => {
        console.log(`Socket connected: ${newSocket.id}`);
        setSocket(newSocket);
      });

      newSocket.on('disconnect', () => {
        console.log(`Socket disconnected: ${newSocket.id}`);
        alert('disconnected');
        setSocket(null);
      });

      newSocket.on('reload', () => {
        alert('Connected');
      });

      newSocket.on('chat', (message: ChatMessage) => {
        console.log(`Received chat message: ${JSON.stringify(message)}`);
        setMessages([...messages, message]);
      });

      // Clean up socket on unmount
      return () => {
        newSocket.disconnect();
      };
    }, []);

    const sendMessage = (message: string) => {
      if (socket) {
        const chatMessage: Pick<ChatMessage, 'message'> = {
          message,
        };
        socket.emit('chat', chatMessage);
        // setMessages([...messages, chatMessage]);
      }
    };

    const chatProps = {
      messages,
      sendMessage,
    };

    return <Component {...props} socket={socket} {...(chatProps as unknown as P)} />;
  };

  return WithSocket;
};

export default withSocket;

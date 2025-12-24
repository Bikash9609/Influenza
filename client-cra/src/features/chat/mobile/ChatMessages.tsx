import React, { useCallback, useEffect, useRef, useState } from 'react';

import {
  Avatar,
  Box,
  CircularProgress,
  Fab,
  IconButton,
  Stack,
  Typography,
  colors,
  css,
  styled,
} from '@mui/material';
import moment from 'moment';
import { FaArrowDown, FaRegEye, FaRegEyeSlash } from 'react-icons/fa';

import { DenseButton } from '@components/UI';
import useRouter from '@hooks/useRouter';

export interface ChatMessage {
  data: Chat[];
  ownerId: string | number;
  loadLast: boolean;
  loadLastLoading: boolean;
  onLoadLast: () => void;
  chatMetaInfo: Pick<ThreadDetail, 'receiver'> & { user: Partial<UserInfo> };
}

function ChatMessages({
  data,
  ownerId,
  loadLast,
  onLoadLast,
  loadLastLoading,
  chatMetaInfo,
}: ChatMessage) {
  const { queryEntries, query, push } = useRouter();
  const chatRef = useRef<HTMLDivElement>(null);
  const [isScrolledUp, setIsScrolledUp] = useState(false);
  const [prevScrollTop, setPrevScrollTop] = useState(0);

  const scrollToBottom = useCallback(() => {
    if (!chatRef.current) return;
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
    setPrevScrollTop(chatRef.current.scrollTop);
  }, []);

  const handleScroll = useCallback(() => {
    if (!chatRef.current) return;
    const { scrollTop } = chatRef.current;
    setIsScrolledUp(scrollTop < prevScrollTop * 0.8);
  }, [prevScrollTop]);

  const handleScrollToChild = useCallback(
    (childId: string) => {
      query.delete('scroll_to');
      push({ search: query.toString() }, { preventScrollReset: true });

      const childElement = document.getElementById(`chat-message-${childId}`);
      if (childElement) {
        childElement.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [push, query]
  );

  useEffect(() => {
    if (chatRef.current) {
      scrollToBottom();
    }
  }, [data, chatRef, scrollToBottom]);

  useEffect(() => {
    if (Number.isInteger(+queryEntries.scroll_to)) {
      handleScrollToChild(queryEntries.scroll_to);
    }
  }, [handleScrollToChild, queryEntries]);

  return (
    <Stack
      direction='column'
      px={1}
      pb={2}
      width='100%'
      justifyContent='flex-start'
      alignItems='flex-start'
      maxWidth='md'
      sx={{
        margin: '0 auto',
        height: 'calc(100dvh - 6rem)',
        py: 0.3,
      }}
    >
      <Stack
        direction='column'
        justifyContent='flex-start'
        alignItems='flex-start'
        width='100%'
        sx={{ overflowY: 'scroll', maxHeight: '90%' }}
        ref={chatRef}
        onScroll={handleScroll}
      >
        {(loadLast || loadLastLoading) && (
          <Stack alignItems='center' sx={{ width: '100%', pb: 3 }}>
            {loadLastLoading ? (
              <Box sx={{ py: 2 }}>
                <CircularProgress size={30} />
              </Box>
            ) : (
              <DenseButton
                disablePadding
                variant='text'
                onClick={onLoadLast}
                sx={{ textTransform: 'unset' }}
              >
                Load more
              </DenseButton>
            )}
          </Stack>
        )}

        {data.map((item) => (
          <MessageItem
            key={item.id}
            data={item}
            isRightAligned={item.sender_id === ownerId}
            avatarSrc={
              item.sender_id === ownerId
                ? chatMetaInfo.user.profile_pic_url
                : chatMetaInfo.receiver.profile_pic_url
            }
            type={item.chat_type}
            isSeen={item.seen_status}
          />
        ))}
      </Stack>
      {isScrolledUp && (
        <Fab
          color='primary'
          aria-label='add'
          variant='circular'
          sx={{
            alignSelf: 'flex-end',

            zIndex: '111',
            position: 'fixed',
            bottom: 90,
          }}
          onClick={scrollToBottom}
        >
          <FaArrowDown />
        </Fab>
      )}
    </Stack>
  );
}

export default ChatMessages;

interface IMessageItem {
  isRightAligned: boolean;
  data: Chat;
  type: 'datebar' | 'text';
  isSeen: boolean;
  avatarSrc?: string;
}

function MessageItem({ isRightAligned, data, type, isSeen, avatarSrc }: IMessageItem) {
  if (type === 'datebar') {
    return (
      <Stack alignItems='center' sx={{ width: '100%', py: 3 }}>
        <Typography variant='caption'>
          {moment(data.createdAt).format('dd DD MMMM YYYY [at] hh:mm A')}
        </Typography>
      </Stack>
    );
  }

  const avatar = (
    <Stack justifyContent='center' sx={{ height: '100%', bottom: 0 }}>
      <Avatar
        src={avatarSrc}
        sx={{
          width: '0.8em',
          height: '0.8em',
          position: 'sticky',
          top: 0,
          zIndex: 11,
          ...(isRightAligned ? { ml: 1 } : { mr: 1 }),
        }}
      />
    </Stack>
  );

  return (
    <>
      <MessageItemStack
        id={`chat-message-${data.id}`}
        direction='row'
        alignItems='center'
        justifyContent={isRightAligned ? 'flex-end' : 'flex-start'}
        $isRightAligned={isRightAligned}
        mb={1}
      >
        {!isRightAligned && avatar}
        <Box>
          <Typography variant='body1' sx={{ fontSize: '1rem' }}>
            {data.message}
          </Typography>
          <Stack
            width='100%'
            direction='row'
            alignItems='center'
            justifyContent={isRightAligned ? 'flex-end' : 'flex-start'}
          >
            <Typography variant='caption' fontSize='0.6rem' color='GrayText' sx={{ opacity: 0.6 }}>
              {moment(data.createdAt).fromNow()}
            </Typography>
            {isRightAligned && (
              <IconButton size='small' sx={{ fontSize: '0.6rem' }}>
                {isSeen ? <FaRegEye /> : <FaRegEyeSlash />}
              </IconButton>
            )}
          </Stack>
        </Box>
        {isRightAligned && avatar}
      </MessageItemStack>
    </>
  );
}

const MessageItemStack = styled(Stack)<{ $isRightAligned: boolean }>`
  padding: 0.5em 0.6em;
  border: 1px solid transparent;
  max-width: 50%;
  float: right;
  align-self: 'flex-start';
  border-radius: 0 1em 1em 1em;
  background: linear-gradient(to left, ${colors.blue[100]} 60%, ${colors.lightBlue[200]} 100%);
  box-sizing: border-box;
  max-width: 100%;
  width: max-content;
  font-size: 16px;
  line-height: 1.27;
  white-space: pre-line;
  box-shadow: 0 5px 10px rgba(0, 0, 0, 0.01);
  cursor: pointer;

  ${({ $isRightAligned }) =>
    $isRightAligned &&
    css`
      align-self: flex-end;
      border-radius: 1em 0 1em 1em;
      background: linear-gradient(to right, ${colors.lightGreen[200]}, ${colors.green[100]});
    `};
`;

import React from 'react';

import { Alert, Avatar, Box, Button, Stack, Typography } from '@mui/material';
import { BiLinkExternal } from 'react-icons/bi';

import { DenseButton, Link } from '@components/UI';
import ScrollableDiv from '@components/UI/ScrollableDiv';
import TextTruncate from '@components/UI/TextTruncate';
import useProjectBid from '@features/manageProject/useProjectBid';
import { withSlashPrefix } from '@helpers/router';

import ChatDisabled from './ChatDisabled';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import ChatMessages from './ChatMessages';
import NoChatRoom from './NoChatRoom';
import Sidebar from './Sidebar';
import useChat from '../useChat';

function ChatMdUpContainer() {
  const { handleAcceptBid } = useProjectBid();
  const {
    handleFireNewMessage,
    messages,
    lastCursor,
    chatHeader,
    getActiveChatRoomsQuery,
    activeThreadId,
    threadQuery,
    recieverStatus,
    retainOldChatsQuery,
    onLoadChatHistory,
    ownerDetails,
    handleUserTyping,
    handleBidAccepted,
    isReconnecting,
    handleChatDelete,
  } = useChat();

  if (
    isReconnecting ||
    getActiveChatRoomsQuery.isFetching ||
    (getActiveChatRoomsQuery.isFetched &&
      (getActiveChatRoomsQuery?.data?.package ?? []).length <= 0)
  ) {
    return <NoChatRoom isLoading={isReconnecting || getActiveChatRoomsQuery.isFetching} />;
  }

  return (
    <Stack
      alignItems='center'
      justifyContent='center'
      sx={{
        minHeight: '100%',
        maxHeight: 'calc(100vh - 64px)',
        height: '100%',
        width: '100vw',
      }}
    >
      <Stack
        direction='row'
        sx={{
          bgcolor: 'background.paper',
          width: '100%',
          height: '100%',
        }}
      >
        <Box sx={{ width: '40%', maxWidth: '400px', bgcolor: 'white', height: '100%' }}>
          {getActiveChatRoomsQuery.data && (
            <Sidebar
              rooms={getActiveChatRoomsQuery?.data?.package}
              activeThreadId={activeThreadId ? +activeThreadId : null}
              onDelete={handleChatDelete}
            />
          )}
        </Box>
        <Box
          sx={{
            width: '50%',
            maxWidth: 'calc(100vw - 400px)',
            height: '100%',
            borderLeft: '1px solid',
            borderColor: 'border.gray.mid',
            bgcolor: '#F6F6F6',
            position: 'relative',
          }}
        >
          {!activeThreadId && (
            <Box p={3} pt={2} sx={{ height: 'calc(100vh - 64px)' }}>
              <Alert variant='filled' severity='info'>
                Select a chat room to get started
              </Alert>
            </Box>
          )}
          {ownerDetails && threadQuery.data && chatHeader && (
            <>
              <ChatHeader user={chatHeader} recieverStatus={recieverStatus} />
              <ChatMessages
                loadLastLoading={retainOldChatsQuery.isFetching}
                onLoadLast={onLoadChatHistory}
                loadLast={!!lastCursor}
                data={messages}
                ownerId={ownerDetails.user.id}
                chatMetaInfo={ownerDetails}
              />

              {threadQuery.data.package.is_active ? (
                <ChatInput onSend={handleFireNewMessage} handleUserTyping={handleUserTyping} />
              ) : (
                <ChatDisabled />
              )}
            </>
          )}
        </Box>
        <Box width='25%'>
          {threadQuery.data && chatHeader && (
            <Box
              sx={{
                bgcolor: '#fff',
                borderLeft: '1px solid',
                borderColor: 'border.gray.mid',
              }}
            >
              <ScrollableDiv maxHeight='calc(100vh - 64px)' minHeight='calc(100vh - 64px)'>
                <Box>
                  <Stack
                    alignItems='center'
                    justifyContent='center'
                    sx={{ borderBottom: '1px solid ', borderColor: 'border.gray.mid', p: 3 }}
                  >
                    <Avatar src={chatHeader.profile_pic_url} sx={{ width: '3em', height: '3em' }} />
                    <Typography
                      textAlign='center'
                      variant='body1'
                      fontWeight={600}
                      mt={1}
                    >{`${chatHeader.first_name} ${chatHeader.last_name}`}</Typography>
                  </Stack>
                  <Stack sx={{ p: 3, borderBottom: '1px solid ', borderColor: 'border.gray.mid' }}>
                    <Typography variant='body1' gutterBottom fontWeight={700} mb={1}>
                      Project
                    </Typography>
                    <Typography variant='body2' gutterBottom sx={{ mb: 2 }}>
                      {threadQuery.data.package.project.title}
                    </Typography>
                    {threadQuery.data.package.is_chat_owner ? (
                      <Link href={`/project/manage/${threadQuery.data.package.project_id}`}>
                        <DenseButton variant='outlined' endIcon={<BiLinkExternal />}>
                          Manage Project
                        </DenseButton>
                      </Link>
                    ) : (
                      <Link
                        href={withSlashPrefix(
                          `/project/manage/${threadQuery.data.package.project_id}`
                        )}
                      >
                        <DenseButton variant='outlined' endIcon={<BiLinkExternal />}>
                          View Project
                        </DenseButton>
                      </Link>
                    )}
                  </Stack>

                  {threadQuery.data.package.bid && (
                    <Stack
                      sx={{
                        p: 3,
                        width: '100%',
                        borderBottom: '1px solid ',
                        borderColor: 'border.gray.mid',
                      }}
                    >
                      <Typography variant='body1' gutterBottom fontWeight={700} mb={1}>
                        Bid
                      </Typography>
                      <Typography
                        variant='body2'
                        sx={{ wordBreak: 'break-word', boxSizing: 'border-box' }}
                      >
                        <TextTruncate
                          text={threadQuery.data.package.bid.description}
                          ellipsis='Read more'
                          length={80}
                        />
                      </Typography>
                      <Typography variant='body2' color='GrayText' mt={1}>
                        {`in ${threadQuery.data.package.bid.time}`}
                      </Typography>
                      {threadQuery.data.package.is_chat_owner && (
                        <Stack
                          direction='row'
                          alignItems='center'
                          justifyContent='center'
                          spacing={3}
                          mt={2}
                        >
                          <Button
                            fullWidth
                            variant='contained'
                            color='success'
                            disabled={!!threadQuery.data.package.bid.accepted_at}
                            onClick={() =>
                              handleAcceptBid(
                                {
                                  bid_id: threadQuery.data.package.bid.id,
                                  project_id: threadQuery.data.package.project_id,
                                },
                                handleBidAccepted
                              )
                            }
                          >
                            {threadQuery.data.package.bid.accepted_at ? 'Accepted' : 'Accept'}
                          </Button>
                          {!threadQuery.data.package.bid.accepted_at && (
                            <Button fullWidth variant='outlined' color='error'>
                              Reject
                            </Button>
                          )}
                        </Stack>
                      )}
                    </Stack>
                  )}

                  {chatHeader?.profile_urls && chatHeader.profile_urls.length > 0 && (
                    <Stack sx={{ p: 3 }}>
                      <Typography variant='body1' gutterBottom fontWeight={700} mb={1}>
                        User Links
                      </Typography>
                      {chatHeader.profile_urls.map((item) => (
                        <Box key={item.value}>
                          <Typography variant='body2' gutterBottom sx={{ mb: 2, fontWeight: 500 }}>
                            {item.urlTitle}
                            <Typography
                              variant='caption'
                              sx={{
                                color: 'GrayText',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                              }}
                            >
                              {item.value}
                              <BiLinkExternal />
                            </Typography>
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  )}
                </Box>
              </ScrollableDiv>
            </Box>
          )}
        </Box>
      </Stack>
    </Stack>
  );
}

export default ChatMdUpContainer;

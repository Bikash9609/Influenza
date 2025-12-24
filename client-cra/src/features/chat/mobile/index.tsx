import { useState } from 'react';

import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Avatar, Box, Dialog, DialogActions, Stack, Typography, useTheme } from '@mui/material';
import { BiLinkExternal } from 'react-icons/bi';

import Loader from '@components/Loader';
import { DenseButton, Link, ScrollableDiv, TextTruncate } from '@components/UI';
import useProjectBid from '@features/manageProject/useProjectBid';

import { ChatDisabled } from './ChatDisabled';
import ChatHeader from './ChatHeader';
import ChatInput from './ChatInput';
import ChatMessages from './ChatMessages';
import ChatList from './Messages';
import useChat from '../useChat';

function MobileChat() {
  const theme = useTheme();
  const { handleAcceptBid } = useProjectBid();
  const {
    activeThreadId,
    getActiveChatRoomsQuery,
    chatHeader,
    recieverStatus,
    retainOldChatsQuery,
    lastCursor,
    messages,
    ownerDetails,
    threadQuery,
    handleUserTyping,
    handleFireNewMessage,
    onLoadChatHistory,
    handleBidAccepted,
    setActiveThreadId,
    handleChatDelete,
  } = useChat();

  const [showInfo, setShowInfo] = useState(false);

  if (activeThreadId && !Number.isNaN(activeThreadId)) {
    return (
      <Box>
        <ChatHeader
          user={chatHeader}
          recieverStatus={recieverStatus}
          onBackClick={() => setActiveThreadId(undefined)}
        />
        <Stack
          sx={{
            pr: 0,
            position: 'fixed',
            top: ['3.13em', '3.49em'],
            left: 0,
            bgcolor: 'white',
            width: '100%',
            zIndex: theme.zIndex.appBar + 1,
          }}
          direction='row'
          alignItems='center'
          justifyContent='flex-start'
        >
          {threadQuery.data && chatHeader && (
            <DenseButton
              onClick={() => setShowInfo(true)}
              variant='text'
              size='small'
              endIcon={<InfoOutlinedIcon />}
              sx={{ fontSize: '0.8rem', pr: 0, mr: 0 }}
            >
              Project Info
            </DenseButton>
          )}
          <Dialog open={showInfo} onClose={() => setShowInfo(false)}>
            {threadQuery.data && chatHeader && (
              <Box
                sx={{
                  bgcolor: '#fff',
                  borderLeft: '1px solid',
                  borderColor: 'border.gray.mid',
                }}
              >
                <ScrollableDiv maxHeight='calc(100vh - 10em)' minHeight='calc(100vh - 10em)'>
                  <Box>
                    <Stack
                      alignItems='center'
                      justifyContent='center'
                      sx={{ borderBottom: '1px solid ', borderColor: 'border.gray.mid', p: 3 }}
                    >
                      <Avatar
                        src={chatHeader.profile_pic_url}
                        sx={{ width: '3em', height: '3em' }}
                      />
                      <Typography
                        textAlign='center'
                        variant='body1'
                        fontWeight={600}
                        mt={1}
                      >{`${chatHeader.first_name} ${chatHeader.last_name}`}</Typography>
                    </Stack>
                    <Stack
                      sx={{ p: 3, borderBottom: '1px solid ', borderColor: 'border.gray.mid' }}
                    >
                      <Typography variant='body1' gutterBottom fontWeight={700} mb={1}>
                        Project
                      </Typography>
                      <Typography variant='body2' gutterBottom sx={{ mb: 2 }}>
                        {threadQuery.data.package.project.title}
                      </Typography>
                      {threadQuery.data.package.is_chat_owner ? (
                        <Link
                          href={`/project/manage/${threadQuery.data.package.project_id}`}
                          newTab
                        >
                          <DenseButton variant='outlined' endIcon={<BiLinkExternal />}>
                            Manage Project
                          </DenseButton>
                        </Link>
                      ) : (
                        <Link href={`/project/${threadQuery.data.package.project_id}`} newTab>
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
                            <DenseButton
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
                            </DenseButton>
                            {!threadQuery.data.package.bid.accepted_at && (
                              <DenseButton fullWidth variant='outlined' color='error'>
                                Reject
                              </DenseButton>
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
                            <Typography
                              variant='body2'
                              gutterBottom
                              sx={{ mb: 2, fontWeight: 500 }}
                            >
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
            <DialogActions>
              <DenseButton variant='outlined' onClick={() => setShowInfo(false)}>
                Close
              </DenseButton>
            </DialogActions>
          </Dialog>
        </Stack>
        <Stack
          sx={{
            px: 1,
            pr: 0,
            bgcolor: 'transparent',
            width: '100%',
            height: ['2em'],
          }}
        />
        {ownerDetails && threadQuery.data && chatHeader ? (
          <ChatMessages
            loadLastLoading={retainOldChatsQuery.isFetching}
            onLoadLast={onLoadChatHistory}
            loadLast={!!lastCursor}
            data={messages}
            ownerId={ownerDetails.user.id}
            chatMetaInfo={ownerDetails}
          />
        ) : (
          <Stack alignItems='center' justifyContent='center' width='100%' height='10em'>
            <Loader centered spinnerSx={{ bgcolor: 'ButtonShadow' }} />
          </Stack>
        )}
        {threadQuery?.data?.package?.is_active ? (
          <ChatInput onSend={handleFireNewMessage} handleUserTyping={handleUserTyping} />
        ) : (
          <ChatDisabled />
        )}
      </Box>
    );
  }

  return (
    <Stack sx={{ bgcolor: 'white', minHeight: '90dvh' }}>
      <ChatList
        rooms={getActiveChatRoomsQuery?.data?.package ?? []}
        activeThreadId={activeThreadId ? +activeThreadId : null}
        onDelete={handleChatDelete}
      />
    </Stack>
  );
}

export default MobileChat;

import React from 'react';

import { Avatar, Stack, Typography, styled } from '@mui/material';

interface ChatHeaderProps {
  user: Pick<UserInfo, 'first_name' | 'last_name' | 'id' | 'profile_pic_url'>;
  recieverStatus: ProfileActivityStatus | null;
}

function ChatHeader({ user, recieverStatus }: ChatHeaderProps) {
  return (
    <HeaderRootStack
      direction='row'
      alignItems='center'
      justifyContent='space-between'
      sx={{
        px: 3,
        py: 2,
        borderBottom: '1px solid',
        borderColor: 'border.gray.mid',
        height: '4em',
      }}
    >
      <Stack direction='row' alignItems='center' justifyContent='flex-start' spacing={2}>
        <Avatar src={user?.profile_pic_url} />
        <Typography variant='body1' sx={{ fontWeight: 700 }}>
          {`${user.first_name} ${user.last_name}`}
          <Typography variant='caption' display='block' color='GrayText'>
            {recieverStatus}
          </Typography>
        </Typography>
      </Stack>
    </HeaderRootStack>
  );
}

export default ChatHeader;

const HeaderRootStack = styled(Stack)`
  background-color: #fff;
`;

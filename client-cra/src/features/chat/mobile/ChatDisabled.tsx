import React from 'react';

import { IconButton, Stack, Typography, styled } from '@mui/material';
import { BsInfoCircle } from 'react-icons/bs';

export function ChatDisabled() {
  return (
    <StyledStack sx={{ pb: 5 }}>
      <Typography
        variant='body2'
        sx={{
          color: 'GrayText',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          textAlign: 'center',
        }}
      >
        <Stack direction='row' alignItems='center' justifyContent='flex-start'>
          <IconButton size='small'>
            <BsInfoCircle />
          </IconButton>
          <strong>Notice</strong>
        </Stack>
        This chat is currently disabled as the project has been deactivated by the author.
      </Typography>
    </StyledStack>
  );
}

export default ChatDisabled;

const StyledStack = styled(Stack)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  position: absolute;
  z-index: 11;
  bottom: 0;
  left: 0;
  background: white;
  padding: 10px 30px;
  border-top: 1px solid ${(props) => props.theme.palette.border.gray.mid};
`;

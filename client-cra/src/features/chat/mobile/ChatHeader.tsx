import { Avatar, Skeleton, Stack, Typography, styled, useTheme } from '@mui/material';

import BackButton from '@components/UI/Buttons/Back';
import { AppRoutePaths } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';
import useRouter from '@hooks/useRouter';

interface ChatHeaderProps {
  user: Pick<UserInfo, 'first_name' | 'last_name' | 'id' | 'profile_pic_url'> | null | undefined;
  recieverStatus: ProfileActivityStatus | null;
  onBackClick: () => void;
}

function ChatHeader({ user, recieverStatus, onBackClick }: ChatHeaderProps) {
  const theme = useTheme();
  const { push } = useRouter();

  const _handleBackClick = () => {
    push(withSlashPrefix(AppRoutePaths.chat));
    setTimeout(() => {
      onBackClick();
    }, 5);
  };

  if (!user) {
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
          height: ['3.13em', '3.49em'],
          maxWidth: '70%',
          width: '100%',
          zIndex: theme.zIndex.appBar + 1,
          top: 0,
          position: 'fixed',
        }}
      >
        <Skeleton width='5em' height='2.5em' />
      </HeaderRootStack>
    );
  }
  return (
    <HeaderRootStack
      direction='row'
      alignItems='center'
      justifyContent='space-between'
      sx={{
        px: 1,
        py: 1,
        borderBottom: '1px solid',
        borderColor: 'border.gray.mid',
        height: ['3.13em', '3.49em'],
        position: 'fixed',
        top: 0,
        width: '100vw',
        zIndex: theme.zIndex.appBar + 1,
      }}
    >
      <Stack direction='row' alignItems='center' justifyContent='flex-start'>
        <BackButton onClick={_handleBackClick} onlyIcon size='medium' />
        <Avatar src={user?.profile_pic_url} />
        <Typography variant='body1' sx={{ fontSize: '0.95rem', fontWeight: 700, ml: 1.5 }}>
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

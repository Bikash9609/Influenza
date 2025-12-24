import React, { useCallback, useState } from 'react';

import {
  Avatar,
  Badge,
  Box,
  Icon,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  OutlinedInput,
  Stack,
  Typography,
  colors,
  styled,
} from '@mui/material';
import { AiOutlineSearch } from 'react-icons/ai';
import { BsTrash } from 'react-icons/bs';
import { useSelector } from 'react-redux';
import { FixedSizeList } from 'react-window';

import { MoreMenuPopover, ZeroState } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';
import TextTruncate from '@components/UI/TextTruncate';
import { AppRoutePaths } from '@constants/appRoutes';
import { getUserInfo } from '@features/auth/authSlice';
import { withSlashPrefix } from '@helpers/router';
import useRouter from '@hooks/useRouter';

import { UpdateDeleteChatParams } from '../api';
import NoChatRoom from '../mdUp/NoChatRoom';

interface SidebarProps {
  rooms: ThreadDetail[];
  activeThreadId: number | null;
  onDelete: (p: UpdateDeleteChatParams) => void;
}

function Sidebar({ activeThreadId, rooms = [], onDelete }: SidebarProps) {
  const { replace, push } = useRouter();

  const userInfo = useSelector(getUserInfo);
  const [filteredRooms, setFilteredRooms] = useState(rooms);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Handle search functionality here
    if (!event.target.value) {
      return setFilteredRooms(rooms);
    }

    setFilteredRooms(() =>
      rooms.filter(
        (item) =>
          `${item.project.user.first_name} ${item.project.user.last_name}`.indexOf(
            event.target.value
          ) > -1
      )
    );
  };

  const handleChatRoomClick = useCallback(
    (threadId: number) => {
      replace({ search: `thread=${threadId}` });
    },
    [replace]
  );

  const renderChatItem = useCallback(
    ({ index, style }: { index: number; style: React.CSSProperties }) => {
      const chat = filteredRooms.length > 0 ? filteredRooms[index] : rooms[index];
      const user = chat.is_chat_owner ? chat.receiver : chat.project.user;

      const userId = userInfo && +userInfo.id;
      const hasUnseenMessage =
        chat.chats.length && !chat.chats[0].seen_status && userId !== +chat.chats[0].sender_id;

      return (
        <Box
          style={style}
          key={chat.id}
          sx={{
            overflow: 'hidden',
            opacity: !chat.is_active ? 0.8 : 1,
          }}
        >
          <ListItemButton
            onClick={() => handleChatRoomClick(+chat.id)}
            sx={{
              py: 1,
              ...(activeThreadId === chat.id && {
                bgcolor: 'bg.blue.aliceBlue',
              }),
            }}
          >
            <ListItemAvatar>
              <Avatar src={user.profile_pic_url} />
            </ListItemAvatar>

            <ListItemText
              primary={`${user.first_name} ${user.last_name}`}
              primaryTypographyProps={{
                variant: 'body1',
                fontSize: '1rem',
                fontWeight: hasUnseenMessage ? 800 : 500,
                textTransform: 'capitalize',
              }}
              secondary={
                <TextTruncate
                  text={hasUnseenMessage ? `You: ${chat.chats[0].message}` : chat.project.title}
                  length={30}
                />
              }
              secondaryTypographyProps={{
                variant: 'caption',
                whiteSpace: 'break-spaces',
                textOverflow: 'ellipsis',
                color: hasUnseenMessage ? 'HighlightText' : 'GrayText',
                fontSize: '0.75rem',
              }}
            />
            <Badge color='primary' invisible={!hasUnseenMessage} variant='dot' />
            {!!chat.is_active === false && (
              <MoreMenuPopover disabledMouseOverAction size='small'>
                <ListItemButton
                  onClick={() => onDelete({ isOwner: chat.is_chat_owner, threadId: chat.id })}
                >
                  <ListItemIcon>
                    <BsTrash />
                  </ListItemIcon>
                  <ListItemText primary='Delete' />
                </ListItemButton>
              </MoreMenuPopover>
            )}
          </ListItemButton>
          <Box sx={{ height: '1em', width: '100%', bgcolor: 'white' }} />
        </Box>
      );
    },
    [activeThreadId, filteredRooms, handleChatRoomClick, onDelete, rooms, userInfo]
  );

  return (
    <Stack>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='flex-start'
        sx={{ p: 1, boxSizing: 'border-box', width: '100%', px: 1 }}
      >
        <BackButton
          title='Home'
          onlyIcon
          onClick={() => push(withSlashPrefix(AppRoutePaths.home))}
        />

        <Typography variant='body1' sx={{ fontWeight: 600, ml: 1 }}>
          Messages
        </Typography>
      </Stack>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='space-between'
        spacing={1}
        sx={{
          height: '100%',
          p: 1,
          boxSizing: 'border-box',
          width: '100%',
          px: 2,
        }}
      >
        <SearchTextField
          fullWidth
          placeholder='Search chat...'
          onChange={handleSearchChange}
          inputProps={{
            style: {
              padding: '0.96em 1em',
              height: '0.65em',
            },
          }}
          startAdornment={
            <Icon sx={{ color: 'GrayText' }}>
              <AiOutlineSearch />
            </Icon>
          }
          sx={{
            borderRadius: 10,
            backgroundColor: colors.blueGrey[50],
          }}
        />
      </Stack>
      <List sx={{ mt: 1 }}>
        {rooms.length <= 0 ? (
          <NoChatRoom height='30dvh' />
        ) : (
          <FixedSizeList
            height={window.innerHeight - 205}
            width='100%'
            itemCount={filteredRooms.length || rooms.length}
            itemSize={80}
          >
            {renderChatItem}
          </FixedSizeList>
        )}
      </List>
    </Stack>
  );
}

export default Sidebar;

const SearchTextField = styled(OutlinedInput)`
  &:active,
  &:hover {
    background-color: ${(props) => props.theme.palette.bg.blue.aliceBlue};
  }
`;

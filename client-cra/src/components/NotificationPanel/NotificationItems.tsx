import { useCallback } from 'react';

import {
  Alert,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  Stack,
  Typography,
  colors,
  styled,
} from '@mui/material';
import moment from 'moment';
import { BsCassette, BsLayersHalf, BsPencil, BsShift, BsSignStop } from 'react-icons/bs';

import { checkPathsExist } from '@helpers/deepKeyExistenceChecker';

import { NotifClickFunction } from './useNotificationPanel';

export interface NotificationItemsProps {
  data: NotificationContent[];
  onNotifClick: NotifClickFunction;
}

function NotificationItems({ data, onNotifClick }: NotificationItemsProps) {
  const getNotifContent = useCallback(
    (notifyType: NotificationType, content: NotificationContent['details']) => {
      switch (notifyType) {
        case 'bid_added':
          return <BidRecievedNotif {...(content as BidRecievedNotifProps)} />;
        case 'project_created':
          return <ProjectCreatedNotif {...(content as ProjectCreatedNotifProps)} />;
        case 'project_deleted':
          return <ProjectDeleteddNotif {...(content as ProjectCreatedNotifProps)} />;
        case 'new_bid_on_project':
          return <BidAddedOnProjectdNotif {...(content as ProjectCreatedNotifProps)} />;
        case 'new_chat_message':
          return <ChatMessageNotif {...(content as ChatMessageNotifProps)} />;
      }
    },
    []
  );
  const getNotifContentAvatarIcon = useCallback((notifyType: NotificationType) => {
    switch (notifyType) {
      case 'bid_added':
        return <BsLayersHalf />;
      case 'project_created':
        return <BsPencil />;
      case 'project_deleted':
        return <BsSignStop />;
      case 'new_bid_on_project':
        return <BsShift />;
      case 'new_chat_message':
        return <BsCassette />;
    }
  }, []);

  return (
    <List sx={{ width: '100%', py: 0 }}>
      {data.length <= 0 && (
        <Typography
          variant='body2'
          textAlign='center'
          sx={{ py: 2, fontWeight: 600, color: 'GrayText' }}
        >
          No new notification
          <Typography variant='caption' sx={{ display: 'block' }}>
            You will see all your notifications here.
          </Typography>
        </Typography>
      )}
      {data.map((item) => (
        <>
          <NotifListItem
            key={item.id}
            onClick={() => onNotifClick(item.type, item.details)}
            alignItems='flex-start'
            sx={({ palette }) => ({
              py: 1.5,
              ...(!item.is_seen && { bgcolor: palette.notification.highlight }),
            })}
          >
            <ListItemAvatar>
              <Avatar
                variant='rounded'
                alt='Remy Sharp'
                src='global/logo_512x512.png'
                sx={{ maxWidth: 30, maxHeight: 30, bgcolor: colors.blue[800] }}
              >
                {getNotifContentAvatarIcon(item.type)}
              </Avatar>
            </ListItemAvatar>

            <Stack>
              {getNotifContent(item.type, item.details)}
              <Typography variant='body2' className='small'>
                {moment(item.createdAt).fromNow()}
              </Typography>
            </Stack>
          </NotifListItem>
          <Divider variant='inset' component='li' light />
        </>
      ))}
    </List>
  );
}

export default NotificationItems;

function EmptyNotif() {
  return (
    <NotifStack direction='row'>
      <Alert severity='info'>Error loading notification</Alert>
    </NotifStack>
  );
}

function BidRecievedNotif(props: BidRecievedNotifProps) {
  if (
    !checkPathsExist(
      ['total_bids', 'latest_bid.user.first_name', 'latest_bid.user.last_name', 'project.title'],
      props
    )
  ) {
    return <EmptyNotif />;
  }

  return (
    <NotifStack direction='row'>
      {props.total_bids > 1 ? (
        <Typography variant='body2'>
          <Typography data-strong variant='body2'>
            {`${props.latest_bid.user.first_name} ${props.latest_bid.user.last_name}`}
          </Typography>
          and
          <Typography data-strong variant='body2'>
            {props.total_bids} others
          </Typography>
          have placed a bid on your project
        </Typography>
      ) : (
        <Typography variant='body2'>
          <Typography data-strong sx={{ mr: 0.5 }}>
            {`${props.latest_bid.user.first_name} ${props.latest_bid.user.last_name}`}
          </Typography>
          has placed a bid on your project
          <Typography data-strong variant='body2' sx={{ ml: 0.5 }}>
            {props.project.title}
          </Typography>
        </Typography>
      )}
    </NotifStack>
  );
}

function ProjectCreatedNotif(props: ProjectCreatedNotifProps) {
  if (!checkPathsExist(['project.title'], props)) {
    return <EmptyNotif />;
  }

  const { project } = props;

  return (
    <NotifStack direction='row'>
      <Typography variant='body2'>
        You created a new project
        <Typography data-strong variant='body2' sx={{ ml: 0.5 }}>
          {project.title}
        </Typography>
      </Typography>
    </NotifStack>
  );
}

function ProjectDeleteddNotif(props: ProjectCreatedNotifProps) {
  if (!checkPathsExist(['project.title'], props)) {
    return <EmptyNotif />;
  }

  const { project } = props;
  return (
    <NotifStack direction='row'>
      <Typography variant='body2'>
        You deactivated your project
        <Typography data-strong variant='body2' sx={{ ml: 0.5 }}>
          {project.title}
        </Typography>
      </Typography>
    </NotifStack>
  );
}

function BidAddedOnProjectdNotif(props: ProjectCreatedNotifProps) {
  if (!checkPathsExist(['project.title'], props)) {
    return <EmptyNotif />;
  }

  const { project } = props;
  return (
    <NotifStack direction='row'>
      <Typography variant='body2'>
        You placed a bid on
        <Typography data-strong variant='body2' sx={{ ml: 0.5 }}>
          {project.title}
        </Typography>
      </Typography>
    </NotifStack>
  );
}

function ChatMessageNotif(props: ChatMessageNotifProps) {
  if (!checkPathsExist(['unread_count', 'from'], props)) {
    return <EmptyNotif />;
  }

  const { from, unread_count } = props;
  return (
    <NotifStack direction='row'>
      <Typography variant='body2'>
        You have
        <Typography data-strong variant='body2' sx={{ ml: 0.5 }}>
          {`${unread_count} new`}
        </Typography>
        messages from
        <Typography data-strong variant='body2'>
          {` ${from.first_name} ${from.last_name}`}
        </Typography>
      </Typography>
    </NotifStack>
  );
}

const NotifStack = styled(Stack)`
  .MuiTypography-root {
    display: inline-block;
    font-size: 14px;
    word-break: keep-all;

    &[data-strong='true'] {
      display: inline;
      font-weight: 600;
      &:not(:first-child) {
        margin-left: 0.3rem;
      }
    }
  }
`;

const NotifListItem = styled(ListItem)`
  cursor: pointer;
  &:hover {
    background: ${colors.blue[50]};
  }

  & .small {
    font-size: 12px;
    color: ${(props) => props.theme.palette.text.secondary};
  }
`;

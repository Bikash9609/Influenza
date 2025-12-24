import React, { useMemo } from 'react';

import {
  Avatar,
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
  colors,
  styled,
} from '@mui/material';
import {
  BsChatLeftHeartFill,
  BsChevronRight,
  BsFillFileTextFill,
  BsHammer,
  BsPencilFill,
} from 'react-icons/bs';
import { useSelector } from 'react-redux';

import { FeedbackDialog } from '@components/ReportDialog';
import { Link } from '@components/UI';
import { AppRoutePaths, AppRouterFullPath } from '@constants/appRoutes';
import { getUserInfo } from '@features/auth/authSlice';
import { withSlashPrefix } from '@helpers/router';

type ActionHandler = (item: LinkItem) => void;

interface LinkItem {
  label: string;
  icon: React.ReactNode;
  link?: string;
  action?: ActionHandler;
  color?: string;
}

type GetLinks = (actionHandler: ActionHandler) => LinkItem[];

const getLinks: GetLinks = (action) => [
  {
    icon: <BsPencilFill />,
    label: 'Post a Job',
    link: AppRouterFullPath['project.create'],
    color: colors.blue[500],
  },
  {
    icon: <BsFillFileTextFill />,
    label: 'Your Projects',
    link: AppRoutePaths.myJobs,
    color: colors.orange[500],
  },
  {
    icon: <BsHammer />,
    label: 'Your Bids',
    link: AppRouterFullPath['project.manage.bids'],
    color: colors.brown[500],
  },
  { icon: <BsChatLeftHeartFill />, label: 'Feedback', action: action, color: colors.green[500] },
];

export function MoreMenuContainer() {
  const [showFeedback, setShowFeedback] = React.useState(false);
  const userInfo = useSelector(getUserInfo);

  const toggleFeedback = () => {
    setShowFeedback((prev) => !prev);
  };

  const linksActionHandler: ActionHandler = (item) => {
    if (item.label === 'Feedback') {
      toggleFeedback();
    }
  };

  const links = useMemo(() => getLinks(linksActionHandler), []);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant='h6'>{`Hello, ${userInfo?.first_name}!`}</Typography>
      <Typography variant='caption' sx={{ color: 'GrayText' }}>
        Use the below options to navigate
      </Typography>

      <Stack
        alignItems='center'
        justifyContent='center'
        sx={{ bgcolor: colors.indigo[50], p: 2, borderRadius: 2, mt: 2 }}
      >
        <Stack
          direction='row'
          alignItems='flex-start'
          justifyContent='flex-start'
          sx={{ width: '100%' }}
        >
          <Avatar sx={{ width: '5rem', height: '5rem' }} src={userInfo?.profile_pic_url}>
            {userInfo?.first_name?.[0] || 'A'}
          </Avatar>
          <Box sx={{ width: '70%', ml: 2 }}>
            <Typography variant='body1' sx={{ fontWeight: 600, mt: 1 }}>
              {[userInfo?.first_name, userInfo?.last_name].join(' ')}
            </Typography>
            <Typography variant='body2' sx={{ color: 'GrayText', fontSize: '0.9rem' }}>
              {userInfo?.email}
            </Typography>
          </Box>
        </Stack>

        <Link style={{ width: '100%' }} href={withSlashPrefix(AppRoutePaths.profile)}>
          <Button fullWidth disableElevation sx={{ mt: 2 }}>
            Edit profile
          </Button>
        </Link>
      </Stack>

      <List sx={{ mt: 3 }}>
        {links.map((item) => (
          <React.Fragment key={item.link}>
            {item.label === 'Feedback' && <Divider sx={{ my: 2 }} />}
            <Link href={item.link ? withSlashPrefix(item.link) : '#'}>
              <ListItemButton
                onClick={() => (typeof item.action === 'function' ? item.action(item) : null)}
              >
                <ListItemIcon sx={{ fontSize: '1.4rem', color: item.color || colors.blue[700] }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    variant: 'body1',
                  }}
                />
                <BsChevronRight />
              </ListItemButton>
            </Link>
          </React.Fragment>
        ))}

        <Divider sx={{ my: 2 }} />

        <Stack
          direction='row'
          alignItems='center'
          justifyContent='flex-start'
          flexWrap='wrap'
          spacing={1}
          sx={{ px: 2 }}
        >
          <Link href={withSlashPrefix(AppRoutePaths.privacy)}>
            <LinkMenuItem variant='caption' color='GrayText'>
              Privacy Policy
            </LinkMenuItem>
          </Link>
          <Link href={withSlashPrefix(AppRoutePaths.termsAndConditions)}>
            <LinkMenuItem variant='caption' color='GrayText'>
              Terms & Conditions
            </LinkMenuItem>
          </Link>
          <Link href={withSlashPrefix(AppRoutePaths.userGuidelines)}>
            <LinkMenuItem variant='caption' color='GrayText'>
              User Guidelines
            </LinkMenuItem>
          </Link>
        </Stack>
      </List>

      <FeedbackDialog show={showFeedback} onClose={toggleFeedback} />
    </Box>
  );
}

const LinkMenuItem = styled(Typography)(() => ({
  fontSize: '0.75rem',
}));

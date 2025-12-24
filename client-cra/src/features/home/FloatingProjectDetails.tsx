import React from 'react';

import {
  AppBar,
  Box,
  Container,
  Drawer,
  Skeleton,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import moment from 'moment';

import { WrapperContainer } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';
import ManageProjectContainer from '@features/manageProject';

import useProjectPreview from './useProjectPreview';

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
  children: React.ReactElement;
}

function ElevationScroll(props: Props) {
  const { children, window } = props;
  // Note that you normally won't need to set the window ref as useScrollTrigger
  // will default to window.
  // This is only being set here because the demo is in an iframe.
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
    target: window ? window() : undefined,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
  });
}

interface FlopatingProjectDetailsProps {
  prefills?: JobPostComplete;
}

function FloatingProjectDetails({ prefills }: FlopatingProjectDetailsProps) {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up('md'));

  const { projectQuery, projectId, handleGoBack } = useProjectPreview();

  if (!projectId || projectQuery.error) return null;

  return (
    <Drawer open variant='temporary' anchor='right' sx={{ bgcolor: 'transparent' }}>
      <ElevationScroll>
        <AppBar
          color='transparent'
          sx={{ bgcolor: 'white', borderBottom: '1px solid', borderColor: 'border.gray.mid' }}
        >
          <Container maxWidth='lg' disableGutters={!mdUp}>
            <Toolbar>
              <BackButton
                variant='text'
                onlyIcon={mdUp ? undefined : true}
                onClick={handleGoBack}
                sx={{ p: 0 }}
              >
                Back
              </BackButton>

              {prefills || projectQuery.data?.package ? (
                <Typography
                  variant='h6'
                  sx={{
                    px: [1, 1, 3],
                    fontWeight: 500,
                    fontSize: ['1rem', '1rem', '1.2rem'],
                    flexGrow: 1,
                    // display: { xs: 'none', sm: 'block' },
                    textTransform: 'capitalize',
                    lineHeight: 1.2,
                  }}
                >
                  {prefills?.title ?? projectQuery.data?.package?.title}
                  {(prefills?.createdAt ?? projectQuery?.data?.package?.createdAt) && (
                    <Typography
                      variant='caption'
                      display='block'
                      sx={{ fontSize: '0.75rem', color: 'GrayText' }}
                    >
                      Posted{' '}
                      {moment(
                        prefills?.createdAt ?? projectQuery?.data?.package?.createdAt
                      ).fromNow()}
                    </Typography>
                  )}
                </Typography>
              ) : (
                <Skeleton width='70%' height='2.5rem' sx={{ ml: 3 }} />
              )}
            </Toolbar>
          </Container>
        </AppBar>
      </ElevationScroll>
      <Box sx={{ bgcolor: 'white', marginTop: '64px', width: '100vw' }}>
        {!prefills && projectQuery.isLoading ? (
          <ManageProjectSkeleton />
        ) : (
          <ManageProjectContainer
            hideTitle
            data={
              projectQuery?.data?.package ??
              ({
                ...prefills,
                tags: (prefills?.tags || []).map((item) => ({
                  ...item,
                  title: (item as any)?.name as string,
                })),
              } as any)
            }
          />
        )}
      </Box>
    </Drawer>
  );
}

export default FloatingProjectDetails;

function ManageProjectSkeleton() {
  return (
    <WrapperContainer maxWidth='lg'>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems='flex-start'
        justifyContent='space-between'
        sx={{ width: '100%', height: 'calc(100vh - 64px)', bgcolor: 'white' }}
        spacing={3}
      >
        <Stack
          spacing={2}
          sx={{
            py: 2,
            px: 2,
            width: { xs: '100%', md: '50%' },
            borderRight: { xs: 'none', md: '1px solid' },
            borderColor: { xs: 'none', md: 'border.gray.mid' },
          }}
        >
          <Stack direction='row' alignItems='flex-start' justifyContent='space-between'>
            <Skeleton width='100%' height='3rem' />
          </Stack>
          <Skeleton width='100%' height='10rem' />
          <Skeleton width='100%' height='5rem' />
          <Skeleton width='100%' height='5rem' />
          <Skeleton width='100%' height='4rem' />
          <Skeleton width='20%' height='3rem' />
        </Stack>
        <Stack width={{ xs: '100%', md: '50%' }} spacing={2} sx={{ p: 3, height: '100%' }}>
          <Stack direction='row' alignItems='flex-start' justifyContent='space-between'>
            <Skeleton width='100%' height='3rem' />
          </Stack>
          <Skeleton width='100%' height='20rem' />
        </Stack>
      </Stack>
    </WrapperContainer>
  );
}

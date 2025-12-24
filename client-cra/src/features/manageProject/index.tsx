import React, { useMemo } from 'react';

import { Box, Container, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import moment from 'moment';
import { useSelector } from 'react-redux';

import { WrapperContainer } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';
import ScrollableDiv from '@components/UI/ScrollableDiv';
import { getUserInfo } from '@features/auth/authSlice';
import useRouter from '@hooks/useRouter';

import BidsPanel from './BidsPanel';
import ProjectTabs from './ProjectTabs';

interface IProjectDetails {
  data: JobPostComplete | null;
  hideTitle?: boolean;
}

function ManageProjectContainer({ data, hideTitle }: IProjectDetails) {
  const theme = useTheme();
  const mdUp = useMediaQuery(theme.breakpoints.up('md'));

  const { goBack } = useRouter();

  const maxHeight = useMemo(() => {
    return mdUp ? 'calc(100vh - 64px)' : '100%';
  }, [mdUp]);

  const userInfo = useSelector(getUserInfo);
  if (!data)
    return (
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='space-between'
        sx={{ maxHeight, height: '100%' }}
      >
        <Typography textAlign='center'>No Project Data</Typography>
      </Stack>
    );

  const isProjectOwner = userInfo && +data.user_id === +userInfo.id;

  return (
    <WrapperContainer maxWidth='lg'>
      <Stack
        direction={{
          xs: 'column',
          md: 'row',
        }}
        alignItems='center'
        justifyContent='space-between'
        sx={{ maxHeight, height: '100%' }}
      >
        <ScrollableDiv
          minHeight={maxHeight}
          maxHeight={maxHeight}
          boxSx={{
            width: { xs: '100vw', md: '50%' },
            borderRight: { xs: 'none', md: '1px solid' },
            borderColor: { xs: 'none', md: 'border.gray.mid' },
          }}
        >
          {!hideTitle && (
            <Stack direction='row' alignItems='center' justifyContent='flex-start'>
              <BackButton
                onlyIcon={mdUp ? undefined : true}
                onClick={() => goBack()}
                variant='text'
                sx={{ p: 0 }}
              >
                Back
              </BackButton>
              <Typography
                variant='body1'
                mb={3}
                sx={{ px: [1, 1, 3], pl: 1, pt: 2, fontWeight: 500, fontSize: '1.4rem' }}
              >
                {data.title}
                {data.createdAt && (
                  <Typography
                    variant='caption'
                    display='block'
                    sx={{ fontSize: '0.75rem', color: 'GrayText' }}
                  >
                    Posted {moment(data.createdAt).fromNow()}
                  </Typography>
                )}
              </Typography>
            </Stack>
          )}

          <Box mt={hideTitle ? 1 : 0}>
            <ProjectTabs data={data} isProjectOwner={!!isProjectOwner} />
          </Box>
        </ScrollableDiv>
        <ScrollableDiv
          minHeight={['92dvh', '92dvh', maxHeight]}
          maxHeight={maxHeight}
          boxSx={{
            width: { xs: '100%', md: '50%' },
          }}
        >
          <Box mt={hideTitle ? 0.6 : 0}>
            <BidsPanel id={data.id} isActive={data.is_active} isProjectOwner={!!isProjectOwner} />
          </Box>
        </ScrollableDiv>
      </Stack>
    </WrapperContainer>
  );
}

export default ManageProjectContainer;

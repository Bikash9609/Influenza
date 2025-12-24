import { ArrowBack } from '@mui/icons-material';
import { Container, IconButton, Stack, Typography } from '@mui/material';
import { useSelector } from 'react-redux';

import { Link } from '@components/UI';
import { getUserInfo } from '@features/auth/authSlice';

import ProjectBids from './ProjectBids';
import ProjectInfo from './ProjectInfo';

export interface IProjectDetails {
  data: JobPostComplete;
}

function ProjectDetails({ data }: IProjectDetails) {
  const userInfo = useSelector(getUserInfo);

  return (
    <Container maxWidth='lg' sx={{ py: 2 }}>
      <Stack
        mt={1}
        flexDirection={'row'}
        alignItems='center'
        sx={{ p: 2, bgcolor: 'white', borderBottom: '1px solid #eee' }}
      >
        <Link href='/'>
          <IconButton
            sx={{
              mr: 2,
            }}
          >
            <ArrowBack fontSize='large' />
          </IconButton>
        </Link>
        <Typography
          sx={{ display: 'inline-block', fontSize: '1.6rem' }}
          variant='h5'
          fontWeight={700}
          maxWidth={'80%'}
        >
          {data.title}
        </Typography>
      </Stack>

      <ProjectInfo data={data} />
      <ProjectBids id={data.id} disableBidAdd={!userInfo?.id || +data.user_id === +userInfo.id} />
    </Container>
  );
}

export default ProjectDetails;

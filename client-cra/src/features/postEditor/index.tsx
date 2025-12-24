import { useState } from 'react';

import { Alert, Container, Stack, Typography } from '@mui/material';

import PostEditor from '@components/PostEditor';
import BackButton from '@components/UI/Buttons/Back';
import { AppRoutePaths } from '@constants/appRoutes';
import msg from '@constants/messages';
import { withSlashPrefix } from '@helpers/router';
import useRouter from '@hooks/useRouter';

import * as API from './api';
import * as Styled from './customStyles';

interface Props {
  data: JobPost;
}

function CreateProjectContainer({ data }: Props) {
  const { params, push } = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      await API.updatePost(params.id as string, data);
      setShowSuccess(true);
    } catch (error: any) {
      setError(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Styled.Root>
      <Container sx={{ pt: 5 }} maxWidth='md'>
        <Stack direction='row' alignItems='center' justifyContent='flex-start' spacing={1}>
          <BackButton
            onlyIcon
            sx={{ width: 'max-content' }}
            onClick={() => push(withSlashPrefix(AppRoutePaths.myJobs))}
          />
          <Typography variant='h5' sx={{ fontWeight: 700 }}>
            Edit Post
          </Typography>
        </Stack>
        {showSuccess && (
          <Alert
            sx={{ mt: 2 }}
            variant='filled'
            severity='success'
            onClose={() => setShowSuccess(false)}
          >
            {msg.POST_UPDATED_SUCCESS_MESSAGE}
          </Alert>
        )}
        {error && (
          <Alert sx={{ mt: 2 }} variant='filled' severity='error' onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <PostEditor prefills={data} onSubmit={onSubmit} loading={loading} />
      </Container>
    </Styled.Root>
  );
}

export default CreateProjectContainer;

import { useEffect, useState } from 'react';

import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
  colors,
} from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { get } from 'lodash';
import { useFieldArray, useForm } from 'react-hook-form';
import { AiFillCloseCircle } from 'react-icons/ai';
import { BsCloudUpload } from 'react-icons/bs';
import { useRevalidator } from 'react-router-dom';

import ProfilePictureUpload from '@components/ProfilePictureUpload';
import { LoadingBackdrop } from '@components/UI';
import BackButton from '@components/UI/Buttons/Back';
import { AppRoutePaths } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';
import useRouter from '@hooks/useRouter';

import * as API from './api';
import Input from '../../components/UI/OutlinedInput';

type ProfileContainerProps = Omit<WithAuthenticationProps, 'token'>;

interface FormFields {
  profileUrls: ProfileUrls[];
  firstName: string;
  lastName: string;
  email: string;
}

function ProfileContainer({ user }: ProfileContainerProps) {
  const { push } = useRouter();

  const { revalidate } = useRevalidator();
  const updateProfilePicMutate = useMutation(API.updateUserProfilePic);
  const [profilePicUrl, setProfilPiceUrl] = useState<string | null | undefined>(
    user.profile_pic_url
  );
  const [editProfilePic, setEditProfilePic] = useState<boolean>(false);

  const {
    formState: { errors, isValid, isDirty, isSubmitting },
    handleSubmit,
    reset,
    control,
    watch,
  } = useForm<FormFields>({ mode: 'all' });

  const { fields, insert, remove } = useFieldArray({
    control,
    name: 'profileUrls',
  });

  const [error, setError] = useState<string | Error | null>(null);
  const profileUrls = watch('profileUrls');

  const handleFormSubmit = async (data: Omit<FormFields, 'email'>) => {
    try {
      const result = await API.updateUserData(data);
      const { package: res } = result;
      if (res) {
        reset({
          firstName: res.first_name,
          lastName: res.last_name,
          email: res.email,
          profileUrls: res.profile_urls ?? undefined,
        });
        setProfilPiceUrl(res.profile_pic_url);
        revalidate();
      }
    } catch (error: any) {
      setError(error.response.data);
    }
  };

  const handleProfilePicUpdate = async (file: File) => {
    updateProfilePicMutate.mutate(
      { profile_pic: file },
      {
        onSuccess: () => {
          window.location.reload();
          revalidate();
        },
        onError: () => alert('There was an error uploading your profile pic'),
      }
    );
  };

  useEffect(() => {
    reset({
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      profileUrls: user.profile_urls || [],
    });
  }, [reset, user]);

  return (
    <Container maxWidth='sm' sx={{ py: 4 }}>
      <Stack direction='row' alignItems='flex-start' spacing={1} mb={3}>
        <BackButton onlyIcon onClick={() => push(withSlashPrefix(AppRoutePaths.home))} />
        <Typography variant='h6' gutterBottom>
          My Profile
          <Typography variant='body2' color='GrayText'>
            Manage your profile data
          </Typography>
        </Typography>
      </Stack>

      {error && (
        <Alert severity='error' sx={{ my: 2 }}>
          {get(error, 'message')}
        </Alert>
      )}

      <LoadingBackdrop loading={updateProfilePicMutate.isLoading}>
        {profilePicUrl && !editProfilePic ? (
          <Stack alignItems='center' justifyContent='center' my={4} spacing={2} p={3}>
            <Avatar
              src={profilePicUrl}
              sx={{ width: '6em', height: '6em', bgcolor: colors.blue[500] }}
            />
            <Button
              variant='outlined'
              onClick={() => setEditProfilePic(true)}
              startIcon={<BsCloudUpload />}
            >
              Edit Profile Pic
            </Button>
          </Stack>
        ) : (
          <ProfilePictureUpload
            onUpload={handleProfilePicUpdate}
            existingUrl={profilePicUrl}
            onCancel={() => setEditProfilePic(false)}
          />
        )}
      </LoadingBackdrop>

      <LoadingBackdrop loading={isSubmitting}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Input
              control={control}
              placeholder='First name'
              errors={errors}
              name='firstName'
              rules={{
                required: { message: 'First name is required', value: true },
              }}
            />
          </Grid>
          <Grid item xs={6}>
            <Input
              errors={errors}
              name='lastName'
              control={control}
              rules={{
                required: { value: true, message: 'Last name is required' },
              }}
              placeholder='Last name'
            />
          </Grid>
          <Grid item xs={12}>
            <Input
              errors={errors}
              name='email'
              control={control}
              rules={{
                required: { value: true, message: 'Email is required' },
              }}
              inputProps={{ disabled: true }}
              placeholder='Email'
            />
          </Grid>

          <Grid item xs={12}>
            <Typography my={3} variant='h6' gutterBottom color='GrayText'>
              Add other links
              <Typography variant='subtitle2' gutterBottom color='GrayText'>
                The following details are public and will be displayed for every job you create.
              </Typography>
            </Typography>

            {fields.map((field, index) => (
              <Stack key={field.id} direction='row' spacing={2} width='100%' mb={2}>
                <Box width='20%'>
                  <Input
                    inputProps={{ fullWidth: true }}
                    errors={errors}
                    name={`profileUrls.${index}.urlTitle`}
                    control={control}
                    rules={{
                      required: { value: true, message: 'URL Title is required' },
                    }}
                    placeholder='URL Title'
                  />
                </Box>
                <Box width='70%'>
                  <Input
                    inputProps={{ fullWidth: true }}
                    errors={errors}
                    name={`profileUrls.${index}.value`}
                    control={control}
                    rules={{
                      required: { value: true, message: 'URL is required' },
                    }}
                    placeholder='URL'
                  />
                </Box>
                <IconButton sx={{ width: '10%', height: '55px' }} onClick={() => remove(index)}>
                  <AiFillCloseCircle />
                </IconButton>
              </Stack>
            ))}

            {(profileUrls ?? []).length < 5 && (
              <Button
                variant='outlined'
                fullWidth
                sx={{ p: 1, mt: 1 }}
                onClick={() =>
                  insert(
                    fields.length,
                    {
                      urlTitle: '',
                      value: '',
                    },
                    { shouldFocus: true }
                  )
                }
              >
                Add new URL
              </Button>
            )}

            <Button
              sx={{
                mt: 3,
                p: 1,
                py: 1.3,
                fontSize: '16px',
                width: '100%',
                boxShadow: '0 5px 10px rgba(0,0,0,0.07)',
              }}
              variant='contained'
              color='warning'
              disabled={!isValid || !isDirty}
              onClick={handleSubmit(handleFormSubmit)}
            >
              Save
            </Button>
          </Grid>
        </Grid>
      </LoadingBackdrop>
    </Container>
  );
}

export default ProfileContainer;

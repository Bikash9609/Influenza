import React from 'react';

import { Box, IconButton, Stack, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { BsInfoCircleFill } from 'react-icons/bs';
import { useSelector } from 'react-redux';

import Loader from '@components/Loader';
import ProfilePictureUpload from '@components/ProfilePictureUpload';
import { AlertBars, AnimatedStack } from '@components/UI';
import { Select, ToggleButtonGroup } from '@components/UI/OutlinedInput';
import indiaInfoJson from '@data/Indian_Cities_In_States.json';
import { getUserInfo } from '@features/auth/authSlice';

import { Step1Fields } from '../types';

const roles = [
  { value: 'client', label: `Advertiser` },
  { value: 'influencer', label: `Influencer` },
  { value: 'Individual', label: `Individual` },
];

type Fields = Step1Fields;

interface Props {
  onFormSubmit: (value: Fields) => void;
}

function PersonalInfo({ onFormSubmit }: Props) {
  const userInfo = useSelector(getUserInfo);

  const {
    control,
    formState: { errors },
    watch,
    handleSubmit,
  } = useForm<Fields>({ criteriaMode: 'all', mode: 'onTouched', reValidateMode: 'onChange' });

  const values = watch();

  if (!userInfo) return <Loader />;

  return (
    <AnimatedStack direction='column' spacing={4}>
      <AlertBars.Base severity='info'>
        Please note: Only Indian users allowed for now.
      </AlertBars.Base>
      <Stack
        direction='row'
        spacing={4}
        component='form'
        id='info-form-initial'
        onSubmit={handleSubmit(onFormSubmit)}
      >
        <Stack spacing={3} width='50%'>
          <Box>
            <Typography variant='body2' sx={{ mb: 2, fontWeight: '600', color: 'GrayText' }}>
              Select the one which applies to you:
            </Typography>

            <Box mb={2}>
              <ToggleButtonGroup
                control={control}
                errors={errors}
                name='userType'
                options={roles}
                rules={{
                  required: {
                    value: true,
                    message: 'This field is required',
                  },
                }}
              />
            </Box>

            {[
              ' Advertiser: You want to advertise your products, brand or something else.',
              ' Influencer: You make videos or reels and have some followers.',
              ' Individual: You do not have followers but you have skills.',
            ].map((item) => (
              <AnimatedStack direction='row' key={item} mb={1}>
                <IconButton sx={{ mr: 1 }} size='small'>
                  <BsInfoCircleFill />
                </IconButton>
                <Typography variant='body2' sx={{ maxWidth: '70%', fontSize: '0.9rem' }}>
                  {item}
                </Typography>
              </AnimatedStack>
            ))}
          </Box>
        </Stack>
        <Stack spacing={3} width='50%'>
          <ProfilePictureUpload
            hideCancel
            onCancel={() => {
              console.log('here');
            }}
            onUpload={() => {
              console.log('here');
            }}
            dense
          />

          <Select
            lable='State'
            control={control}
            placeholder='State'
            errors={errors}
            name='state'
            options={Object.keys(indiaInfoJson).map((state) => ({ value: state, label: state }))}
            rules={{
              required: {
                value: true,
                message: 'This field is required',
              },
            }}
          />
          <Select
            lable='City'
            control={control}
            placeholder='City'
            errors={errors}
            name='city'
            options={
              values.state?.value
                ? (indiaInfoJson as any)[values.state.value].map((item: string) => ({
                    label: item,
                    value: item,
                  }))
                : []
            }
            rules={{
              required: {
                value: true,
                message: 'This field is required',
              },
              validate(value: any) {
                if (!value) return 'This field is required';

                if (!values.state) return 'Please select a state first';
                const existsInState = (indiaInfoJson as any)[values.state.value].includes(
                  value.value
                );
                return existsInState || 'Selected city and state does not match.';
              },
            }}
          />
        </Stack>
      </Stack>
    </AnimatedStack>
  );
}

export default PersonalInfo;

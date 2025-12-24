import React from 'react';

import { Stack, ToggleButton, ToggleButtonGroup, Typography, colors, styled } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { ButtonWithLoader } from '@components/UI';
import Input from '@components/UI/OutlinedInput';
import useRouter from '@hooks/useRouter';
import useSnackbar from '@hooks/useSnackbar';

import api, { EmailLoginPayload, EmailSignupPayload } from './api';
import { fetchUserInfo, getIsAuthLoading, setUserInfo } from './authSlice';

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

type Data = EmailLoginPayload | EmailSignupPayload;

function EmailAuth() {
  const dispatch = useDispatch();
  const isAuthLoading = useSelector(getIsAuthLoading);

  const { push } = useRouter();
  const { triggerSnack } = useSnackbar();
  const [isLogin, setIsLogin] = React.useState(true);
  const {
    control,
    formState: { errors, isSubmitting, isValid },
    handleSubmit,
  } = useForm<Data>();

  const _handleIsLoginToggle = () => setIsLogin((prev) => !prev);

  const _handleLogin = async (data: EmailLoginPayload) => {
    try {
      const result = await api.emailLogin(data);
      dispatch(setUserInfo(result.package));
      dispatch(fetchUserInfo());
      push('/');
      window.location.reload();
    } catch (error: any) {
      console.log(error);
      triggerSnack({ title: error.message ?? 'Error logging in, please try again' });
    }
  };

  const _handleSignup = async (data: EmailSignupPayload) => {
    try {
      const result = await api.emailSingup(data);
      dispatch(setUserInfo(result.package));
      dispatch(fetchUserInfo());
      push('/');
      window.location.reload();
    } catch (error: any) {
      console.log(error);
      triggerSnack({ title: error.message ?? 'Error Signing up, please try again' });
    }
  };

  const _handleFormSubmit = handleSubmit(async (data: Data) => {
    if (isLogin) await _handleLogin(data as EmailLoginPayload);
    else await _handleSignup(data as EmailSignupPayload);
  });

  return (
    <RootStack maxWidth='sm' spacing={2} pt={2}>
      <ToggleButtonGroupStyled
        color='primary'
        value={isLogin ? 'login' : 'signup'}
        exclusive
        onChange={_handleIsLoginToggle}
        aria-label='Platform'
      >
        <ToggleButton value='login'>Log in</ToggleButton>
        <ToggleButton value='signup'>Sign up</ToggleButton>
      </ToggleButtonGroupStyled>
      {!isLogin && (
        <Stack direction='row' alignItems='center' justifyContent='space-between' spacing={2}>
          <Input
            control={control}
            placeholder='First name'
            errors={errors}
            name='first_name'
            rules={{
              required: { message: 'First name is required', value: true },
            }}
          />
          <Input
            control={control}
            placeholder='Last name'
            errors={errors}
            name='last_name'
            rules={{
              required: { message: 'Last name is required', value: true },
            }}
          />
        </Stack>
      )}
      <Input
        control={control}
        placeholder='Email'
        errors={errors}
        name='email'
        rules={{
          required: { message: 'Last name is required', value: true },
        }}
      />
      <Input
        control={control}
        placeholder='Password'
        errors={errors}
        name='password'
        inputProps={{ type: 'password' }}
        rules={{
          required: { message: 'Password is required', value: true },
          ...(!isLogin && {
            pattern: {
              value: passwordRegex,
              message:
                'Password must be at least 8 characters long and include at least one letter, one number, and one special character (@$!%*#?&)',
            },
          }),
        }}
      />
      <LostAccountLink
        variant='body2'
        px={0.5}
        alignSelf='flex-end'
        color={colors.blue[900]}
        fontSize='.9rem'
      >
        Lost your account? Recover now
      </LostAccountLink>
      <ButtonWithLoader
        disabled={!isValid}
        isLoading={isSubmitting || isAuthLoading}
        onClick={_handleFormSubmit}
        variant='contained'
        color='primary'
        disableElevation={!isValid}
        sx={{
          // backgroundColor: 'white',
          // color: 'MenuText',
          borderRadius: '0.6rem',
        }}
      >
        Submit
      </ButtonWithLoader>
    </RootStack>
  );
}

export default EmailAuth;

const RootStack = styled(Stack)`
  transition: all 0.27s linear;

  & .MuiInputBase-root {
    border: none;
    outline: none;
    box-shadow: none;
    background-color: ${({ theme }) => theme.palette.background.paper};
    input {
      padding: 0.8rem 1rem;
      font-size: 1rem;
    }
  }

  & .errorMsg {
    font-size: 1rem;
    line-height: 1;
    padding-top: 0.5rem;
  }
`;

const ToggleButtonGroupStyled = styled(ToggleButtonGroup)`
  justify-content: flex-end;
  margin-bottom: 1rem;
  width: max-content;
  box-shadow: 0 2px 3px #00000023;

  & .MuiToggleButton-root {
    padding: 0.4rem 1rem;
    border: none;
    outline: none;
    box-shadow: none;
    background-color: white;
    text-transform: capitalize;
    background-color: #f8f9fc;
    border: 1px solid transparent;

    &:hover {
      background-color: #abddf7 !important;
    }

    &.Mui-selected {
      background-color: #e2f5ff;
    }
  }
`;

const LostAccountLink = styled(Typography)`
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

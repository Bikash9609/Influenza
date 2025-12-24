import React, { useEffect, useState } from 'react';

import { IconButton, Modal, Stack, Typography, colors, styled } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { BsBootstrapReboot, BsCheckLg, BsShieldLockFill } from 'react-icons/bs';
import OTPInput from 'react-otp-input';
import { useSelector } from 'react-redux';

import { AnimatedStack, BlurrBg, ButtonWithLoader } from '@components/UI';
import api from '@features/auth/api';
import { getUserInfo } from '@features/auth/authSlice';
import useSnackbar from '@hooks/useSnackbar';

export const withValidateEmailVerification = (Component: React.ComponentType<any>) => {
  const ValidateEmailVerification: React.FC = (props) => {
    const { triggerSnack } = useSnackbar();
    const userInfo = useSelector(getUserInfo);
    const [otp, setOtp] = useState('');
    const [showModal, setShowModal] = useState(false);

    const resendEmailMutatate = useMutation(api.resendVerificationEmail);
    const verifyEmailMutate = useMutation(api.verifyEmail);

    const _handleResendVerificationEmail = async () => {
      try {
        await resendEmailMutatate.mutateAsync();
        triggerSnack({ title: 'Email re-sent successfully!' });
      } catch (error: any) {
        triggerSnack({ title: error.message });
      }
    };

    const _handleVerifyEmail = async () => {
      try {
        await verifyEmailMutate.mutateAsync(otp);
        triggerSnack({ title: 'Your email has been successfully verified!' });
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      } catch (error: any) {
        setOtp('');
        triggerSnack({ title: 'Invalid OTP' ?? error.message });
      }
    };

    console.log(userInfo);
    useEffect(() => {
      if (userInfo && !userInfo?.email_verified && !showModal) {
        setShowModal(true);
      }
    }, [userInfo, showModal]);

    return (
      <>
        <Component {...props} />
        {userInfo && (
          <Modal
            open={showModal}
            aria-labelledby='email-verification-modal'
            aria-describedby='email-verification-modal-to-verify-user-email'
          >
            <BlurrBg
              rootContainerProps={{
                width: '100vw',
                height: '100dvh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              contentBoxProps={{ height: 'max-content !important', borderRadius: '1rem' }}
            >
              <MainStack alignItems='center' justifyContent='center' sx={{ bgcolor: '#fff' }}>
                <InnerStack alignItems='center' justifyContent='center'>
                  <IconButton size='large' sx={{ fontSize: '5rem', color: colors.indigo[500] }}>
                    <BsShieldLockFill />
                  </IconButton>
                  <Typography
                    variant='h1'
                    textAlign='center'
                    sx={{ fontSize: '2rem', fontWeight: 500, mt: 2 }}
                  >
                    Verify your email address
                  </Typography>
                  <Typography
                    variant='body2'
                    textAlign='center'
                    maxWidth='25rem'
                    mt={2}
                    color='GrayText'
                  >
                    Check Your Email <strong>({userInfo.email})</strong> for a One-Time Password.
                  </Typography>

                  <Stack mt={4}>
                    <Typography
                      variant='body2'
                      textAlign='center'
                      maxWidth='25rem'
                      mt={2}
                      color='GrayText'
                      mb={2}
                      fontWeight={600}
                    >
                      Please enter the code below
                    </Typography>
                    <OTPInput
                      value={otp}
                      onChange={setOtp}
                      numInputs={4}
                      renderSeparator={<SeparatorSpan> </SeparatorSpan>}
                      renderInput={(props) => <OtpInputField {...props} />}
                    />
                  </Stack>

                  <Stack
                    direction='row'
                    alignItems='center'
                    justifyContent='space-between'
                    spacing={4}
                    mt={8}
                  >
                    <ButtonWithLoader
                      startIcon={<BsBootstrapReboot />}
                      variant='outlined'
                      isLoading={resendEmailMutatate.isLoading || verifyEmailMutate.isLoading}
                      onClick={_handleResendVerificationEmail}
                    >
                      Resend
                    </ButtonWithLoader>
                    <ButtonWithLoader
                      startIcon={<BsCheckLg />}
                      variant='contained'
                      isLoading={resendEmailMutatate.isLoading || verifyEmailMutate.isLoading}
                      onClick={_handleVerifyEmail}
                    >
                      Submit
                    </ButtonWithLoader>
                  </Stack>
                </InnerStack>
              </MainStack>
            </BlurrBg>
          </Modal>
        )}
      </>
    );
  };
  return ValidateEmailVerification;
};

const MainStack = styled(AnimatedStack)(({ theme }) => ({
  outline: 'none',
  backgroundColor: '#ffffffef',
  borderRadius: '1rem',
}));

const InnerStack = styled(Stack)(({ theme }) => ({
  borderRadius: '2rem',
  width: '35rem',
  padding: theme.spacing(3),
  paddingTop: theme.spacing(5),
  paddingBottom: theme.spacing(5),
}));

const SeparatorSpan = styled('span')(({ theme }) => ({
  width: '0.8rem',
}));

const OtpInputField = styled('input')(({ theme, value }) => ({
  borderRadius: theme.shape.borderRadius + 5,
  border: '1px solid',
  borderColor: theme.palette.border.gray.mid,
  height: '4rem',
  minWidth: '4rem',
  fontSize: '2.5rem',
  fontWeight: 700,
  color: theme.palette.text.secondary,
  transition: 'all 0.27s linear',
  outline: 'none',
  '&:focus': {
    transform: 'scale(1.1)',
  },
  backgroundColor: !value ? theme.palette.background.paper : colors.blueGrey[50],
}));

import { Box, Divider, Stack, Typography } from '@mui/material';
import { GoogleOAuthProvider } from '@react-oauth/google';

import { Link, Logo } from '@components/UI';
import { AppRoutePaths } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';

import EmailAuth from './EmailAuth';
import ProvideGoogleLogin from './GoogleLogin';

function RightContent() {
  return (
    <Stack sx={{ px: 10, borderRadius: 2, maxWidth: '35rem', pb: 10 }}>
      <Box pt={3} pb='5rem'>
        <Logo />
      </Box>
      <EmailAuth />
      <Divider variant='fullWidth' sx={{ mt: 3 }}>
        <Typography>Or</Typography>
      </Divider>
      <Stack py={1} pt={2} alignItems='center'>
        <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID as string}>
          <ProvideGoogleLogin />
        </GoogleOAuthProvider>
        <Typography textAlign='center' variant='caption' sx={{ fontSize: '0.8rem', mt: 3 }}>
          * Login/Sign up implies acceptance of our{' '}
          <Link newTab underline href={withSlashPrefix(AppRoutePaths.termsAndConditions)}>
            Terms & Conditions
          </Link>{' '}
          and{' '}
          <Link newTab underline href={withSlashPrefix(AppRoutePaths.privacy)}>
            Privacy Policy
          </Link>
          .
        </Typography>
      </Stack>
    </Stack>
  );
}

export default RightContent;

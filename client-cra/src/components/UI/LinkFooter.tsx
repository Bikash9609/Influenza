import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { ListItem, ListItemIcon, Stack, Typography } from '@mui/material';

import { AppRoutePaths } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';

import { Link } from './Links';
import { Logo } from './Logo';
import { WrapperContainer } from './WrapperContainer';

export function LinkFooter() {
  return (
    <Stack sx={{ width: '100vw', py: 2, bgcolor: 'bg.blue.superBlue', color: 'white' }}>
      <WrapperContainer maxWidth='lg'>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          alignItems='center'
          justifyContent='space-between'
        >
          <Logo />

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            alignItems='center'
            justifyContent='flex-end'
            sx={{ mt: { xs: 2, md: 0 } }}
          >
            <Link href={withSlashPrefix(AppRoutePaths.home)}>
              <ListItem dense>
                <Typography variant='caption' color='white'>
                  Home
                </Typography>
              </ListItem>
            </Link>
            <Link href={withSlashPrefix(AppRoutePaths.privacy)}>
              <ListItem dense>
                <Typography variant='caption' color='white'>
                  Privacy Policy
                </Typography>
              </ListItem>
            </Link>
            <Link href={withSlashPrefix(AppRoutePaths.termsAndConditions)}>
              <ListItem dense>
                <Typography variant='caption' color='white'>
                  Terms & Conditions
                </Typography>
              </ListItem>
            </Link>
            <Link href={withSlashPrefix(AppRoutePaths.userGuidelines)}>
              <ListItem dense>
                <Typography variant='caption' color='white'>
                  User Guidelines
                </Typography>
              </ListItem>
            </Link>
          </Stack>
        </Stack>
      </WrapperContainer>
    </Stack>
  );
}

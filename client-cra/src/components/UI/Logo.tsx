import React from 'react';

import { Stack, Typography, colors } from '@mui/material';

import { AppRoutePaths } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';

import { Link } from './Links';

type Props = {
  height?: number | string;
  logoOnly?: boolean;
};

export function Logo({ height, logoOnly }: Props) {
  return (
    <Link href={withSlashPrefix(AppRoutePaths.home)}>
      <Stack direction='row' alignItems={'center'} component='div'>
        <img height={height ?? '65px'} src={'/logo_512x512.png'} alt='Frulow' />
        {!logoOnly && (
          <Typography
            variant='body1'
            ml={1}
            sx={{ fontWeight: '600', fontSize: '1.2rem', color: colors.blue[800], lineHeight: 1 }}
          >
            Frulow
            <Typography variant='caption' sx={{ color: 'GrayText', display: 'block' }}>
              Elevation above you.
            </Typography>
          </Typography>
        )}
      </Stack>
    </Link>
  );
}

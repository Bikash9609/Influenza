import React from 'react';

import { Create } from '@mui/icons-material';
import { Fab } from '@mui/material';

import { Link } from '../Links';

export function CreateProjectFab() {
  return (
    <Fab
      title='Create project'
      variant='circular'
      color='info'
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed',
        bottom: (theme) => theme.spacing(10),
        right: (theme) => theme.spacing(2),
      }}
    >
      <Link href='/project/create'>
        <Create />
      </Link>
    </Fab>
  );
}

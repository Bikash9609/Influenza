import React from 'react';

import { Button, Icon, Stack, Typography } from '@mui/material';
import { RxCardStackMinus } from 'react-icons/rx';

function NoBidsAvailable() {
  return (
    <Stack
      minHeight='10em'
      justifyContent='center'
      alignItems='center'
      bgcolor='background.paper'
      sx={{ py: 6 }}
    >
      <Icon fontSize='large' sx={{ fontSize: '5rem', mb: 2, color: 'GrayText' }}>
        <RxCardStackMinus />
      </Icon>
      <Typography variant='h4' sx={{ fontWeight: 700, color: 'GrayText' }}>
        No bidder yet!
      </Typography>
      <Typography variant='body1' sx={{ fontWeight: 700, color: 'GrayText' }}>
        It&#39;s a greate opportunity
      </Typography>
      <Button variant='contained' color='secondary' sx={{ px: 4, py: 1.5, mt: 2, width: '16em' }}>
        Add your bid
      </Button>
    </Stack>
  );
}

export default NoBidsAvailable;

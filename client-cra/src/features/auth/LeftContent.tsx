import React from 'react';

import { Box, Typography, styled } from '@mui/material';

function LeftContent() {
  return (
    <Box px={10}>
      <HeaderText variant='h1' sx={{ fontSize: '4rem', fontWeight: 600 }}>
        Sell Your Software, <br />
        Connect with Buyers!
      </HeaderText>
      <Typography variant='body1' mt={3} color='#fff'>
        Explore endless opportunities and unleash your potential today!
      </Typography>
    </Box>
  );
}

export default LeftContent;

const HeaderText = styled(Typography)`
  color: #fff;
`;

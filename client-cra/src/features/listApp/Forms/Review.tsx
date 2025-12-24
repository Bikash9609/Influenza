import React from 'react';

import { Box, Typography, colors } from '@mui/material';
import { BsHandThumbsUp } from 'react-icons/bs';

import { AnimatedStack } from '@components/UI';

interface Props {
  onFormSubmit: (value: any) => void;
}
function Review({ onFormSubmit }: Props) {
  return (
    <AnimatedStack
      alignItems='center'
      justifyContent='center'
      direction='column'
      spacing={4}
      pb={30}
    >
      <BsHandThumbsUp size='10rem' color={colors.blueGrey[800]} />
      <Box>
        <Typography textAlign='center' variant='h5'>
          Thank you for sharing the details
        </Typography>
        <Typography textAlign='center' color='GrayText'>
          Click the next button above to continue.
        </Typography>
      </Box>
    </AnimatedStack>
  );
}

export default Review;

import React from 'react';

import { Avatar, Button, Stack, Typography, colors, styled } from '@mui/material';
import { BsStarFill } from 'react-icons/bs';

import { AnimatedStack, DenseButton, PlaceholderImage, TextTruncate } from '@components/UI';
import { currencySymbol } from '@constants/currency';
import { truncateToTwoDecimalPlaces } from '@helpers/number';

function HorItem() {
  return (
    <RootStack direction='column' spacing={1.6}>
      <PlaceholderImage />
      <Stack direction='row' alignItems='flex-start' justifyContent='flex-start' spacing={2}>
        <Stack alignItems='center' justifyContent='center'>
          <Avatar
            sx={{ width: '2.6rem', height: '2.6rem' }}
            src='https://mui.com/static/images/avatar/1.jpg'
          />
          <IconWithText variant='text' startIcon={<BsStarFill />} className='starIcon'>
            5
          </IconWithText>
        </Stack>

        <Stack spacing={1}>
          <Typography className='title'>{`Create an ad for Frulow.com to showcase it's features and promote it worldwide`}</Typography>
          <Typography variant='body2' sx={{ fontSize: '0.9rem', color: 'GrayText' }}>
            <TextTruncate
              text={`We are looking for a real data scientist in any answer with chatGPT will be automatically deleted, the payment will be done at the task not on time, speak French, this is an advantage, reference requests with demo link or apk files is mandatory`}
            />
          </Typography>

          <Stack direction='row' alignItems='center' justifyContent='space-between' pt={0.5}>
            <Stack>
              <Typography
                variant='overline'
                sx={{
                  py: 0,
                  my: 0,
                  lineHeight: 1,
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  color: 'GrayText',
                }}
              >
                Budget
              </Typography>
              <InfoSpan>
                <span className='dark'>
                  {`${currencySymbol.inr}${truncateToTwoDecimalPlaces('29.9999999')} - ${
                    currencySymbol.inr
                  }${truncateToTwoDecimalPlaces('29.9999999')}`}
                </span>
              </InfoSpan>
            </Stack>
            <Stack>
              <Typography
                variant='overline'
                sx={{
                  py: 0,
                  my: 0,
                  lineHeight: 1,
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  color: 'GrayText',
                }}
              >
                In
              </Typography>
              <InfoSpan>
                <span className='dark'>2 days</span>
              </InfoSpan>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </RootStack>
  );
}

export default HorItem;

const RootStack = styled(AnimatedStack)(({ theme }) => ({
  borderRadius: theme.shape.borderRadius + 5,
  padding: theme.spacing(2),
  background: theme.palette.common.white,
  transition: 'all 0.17s linear',
  '&:hover': {
    boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
  },

  '.title': {
    fontSize: '1rem',
    fontWeight: 600,
    color: theme.palette.primary.dark,
    cursor: 'pointer',
    transition: 'all 0.27s linear',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
}));

const InfoSpan = styled(Typography)(({ theme }) => ({
  fontWeight: theme.typography.fontWeightBold,
  color: colors.grey[600],

  '& .dark': {
    color: theme.palette.text.primary,
  },
}));

const IconWithText = styled(Button)(({ theme }) => ({
  padding: 0,
  margin: 0,
  color: theme.palette.text.primary,
  minWidth: 'max-content',
  'span:first-child': {
    marginRight: '0.1rem',
    svg: {
      fontSize: '0.96rem',
    },
  },

  '&.starIcon': {
    color: colors.orange[600],
  },
}));

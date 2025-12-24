import React, { PropsWithChildren } from 'react';

import {
  Avatar,
  Box,
  BoxProps,
  Button,
  Chip,
  Stack,
  Typography,
  colors,
  styled,
} from '@mui/material';
import moment from 'moment';
import { BsStarFill } from 'react-icons/bs';
import { useParams } from 'react-router-dom';

import { ButtonWithLoader, Carousel, VideoUploader, ZeroState } from '@components/UI';
import { currencySymbol } from '@constants/currency';
import { truncateToTwoDecimalPlaces } from '@helpers/number';

function ItemWithLabel({
  label,
  children,
  sx,
}: PropsWithChildren<{ label: string; sx?: BoxProps['sx'] }>) {
  return (
    <Box sx={sx}>
      <Typography
        variant='body1'
        sx={{
          textTransform: 'uppercase',
          fontSize: '0.95rem',
          color: 'text.primary',
          fontWeight: 600,
          py: 1,
        }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );
}

function Detail() {
  const { id } = useParams();

  if (!id) {
    return (
      <RootStack p={2}>
        <ZeroState title='No card selected' sub='Click on a sponspor card to view details here' />
      </RootStack>
    );
  }
  return (
    <RootStack px={3} py={2}>
      <Stack spacing={2}>
        <Stack direction='row' alignItems='flex-start' justifyContent='flex-start' spacing={2}>
          <Stack alignItems='center' justifyContent='center'>
            <Avatar
              sx={{ width: '2.6rem', height: '2.6rem' }}
              src='https://mui.com/static/images/avatar/1.jpg'
            />
            <IconWithText
              variant='text'
              startIcon={<BsStarFill />}
              className='starIcon'
              sx={{ mt: 2 }}
            >
              5
            </IconWithText>
          </Stack>
          <Box>
            <Typography variant='body1' sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
              {`Create an ad for Frulow.com to showcase it's features and promote it worldwide`}
            </Typography>
            <Stack direction='row' alignItems='center' justifyContent='space-between'>
              <Typography
                variant='overline'
                sx={{ fontSize: '0.8rem', fontWeight: 500, color: 'GrayText' }}
              >
                {`Media Tech Pvt. Ltd.`}
              </Typography>
              <Typography sx={{ fontSize: '0.9rem' }} color='GrayText' variant='body2'>
                {moment.duration().humanize()}
              </Typography>
            </Stack>
          </Box>
        </Stack>
        <HeroImageBox>
          <Carousel
            navigation
            slidesPerView={1}
            images={[
              {
                id: 1,
                src: 'https://images.unsplash.com/photo-1516390118834-21602d501886?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2736&q=80',
              },
              {
                id: 2,
                src: 'https://images.unsplash.com/photo-1516390118834-21602d501886?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2736&q=80',
              },
              {
                id: 3,
                src: 'https://images.unsplash.com/photo-1516390118834-21602d501886?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2736&q=80',
              },
            ]}
          />
        </HeroImageBox>
        <Stack>
          <Stack
            spacing={4}
            direction='row'
            alignItems='center'
            justifyContent='space-between'
            mt={2}
          >
            <Stack>
              <Typography
                variant='overline'
                sx={{
                  py: 0,
                  my: 0,
                  lineHeight: 1.2,
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'GrayText',
                }}
              >
                Budget
              </Typography>
              <InfoSpan sx={{ fontSize: '1.4rem' }}>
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
                  lineHeight: 1.2,
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'GrayText',
                }}
              >
                In
              </Typography>
              <InfoSpan sx={{ fontSize: '1.4rem' }}>
                <span className='dark'>2 days</span>
              </InfoSpan>
            </Stack>
          </Stack>

          <ButtonWithLoader sx={{ mt: 2 }} fullWidth variant='contained' color='primary'>
            Apply
          </ButtonWithLoader>
          <VideoUploader
            open={false}
            handleClose={() => console.log('here')}
            onSave={() => console.log('saving..')}
          />
        </Stack>

        <Stack>
          <ItemWithLabel label='Tags'>
            {['instagram', 'influencer', 'youtube', '2.5 million'].map((item) => (
              <ChipStyled key={item} label={item} sx={{ bgcolor: colors.blueGrey[100] }} />
            ))}
          </ItemWithLabel>
          <ItemWithLabel label='Description' sx={{ mt: 2 }}>
            <Typography className='description'>
              {`I am looking for a React JS and Next JS front-end developer to work on my website project. The ideal candidate should have experience in creating responsive designs and layouts, as well as implementing interactive forms and user input. Additionally, knowledge in animation and visual effects is highly desirable.

                Specific requirements for the project include:

                - Creating a responsive design and layout for the website
                - Implementing interactive forms and user input functionality
                - Incorporating animation and visual effects to enhance the user experience

                As I do not have any design mockups, the freelancer will need to design the website from scratch. However, I do have some ideas that can be discussed and implemented.

                The timeline for the project is less than 1 month, so the freelancer should be able to work efficiently and deliver within the given timeframe.

                If you have the skills and experience mentioned above, please submit your proposal with relevant examples of your previous work.`}
            </Typography>
          </ItemWithLabel>
          <ItemWithLabel sx={{ mt: 2 }} label='Min. Followers'>
            <Typography variant='body2'> 2k or Above</Typography>
          </ItemWithLabel>
          <ItemWithLabel sx={{ mt: 2 }} label='Content Type'>
            <Typography variant='body2'> Drama, Music, Videos, TikTok</Typography>
          </ItemWithLabel>
        </Stack>
      </Stack>
    </RootStack>
  );
}

export default Detail;

const RootStack = styled(Stack)(({ theme }) => ({
  minHeight: '100dvh',
  height: '100%',
  background: theme.palette.common.white,
  overflowY: 'scroll',

  '.description': {
    fontSize: '1rem',
    whiteSpace: 'pre-line',
  },
}));

const HeroImageBox = styled(Box)(({ theme }) => ({
  width: '100%',
  height: '18rem',
  borderRadius: theme.shape.borderRadius + 5,
  overflow: 'hidden',

  img: {
    objectFit: 'cover',
    boxSizing: 'border-box',
    width: '100%',
    height: '100%',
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

const ChipStyled = styled(Chip)(({ theme }) => ({
  marginBottom: '0.5rem',
  marginRight: '0.5rem',
  borderRadius: theme.shape.borderRadius + 5,
  fontSize: '0.9rem',
}));

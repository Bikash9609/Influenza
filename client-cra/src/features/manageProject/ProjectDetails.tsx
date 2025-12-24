import React from 'react';

import { Alert, AlertTitle, Box, Chip, Divider, Stack, Tooltip, Typography } from '@mui/material';

import { BasicReportDialog } from '@components/ReportDialog';
import { ReportFormTypes } from '@components/ReportDialog/useReportDialog';
import { TextWithInfoPopver } from '@components/UI';
import { formatCurrency } from '@utility/currencyFormat';

function ProjectDetails({
  id,
  tags,
  budget,
  description,
  profile_urls,
  isProjectOwner,
  show_profile_links,
  is_active,
}: Pick<
  JobPostComplete,
  'description' | 'tags' | 'budget' | 'show_profile_links' | 'id' | 'is_active'
> & {
  isProjectOwner: boolean;
} & Pick<UserInfo, 'profile_urls'>) {
  return (
    <Stack spacing={3}>
      <Box>
        {is_active !== undefined && !is_active && (
          <Alert sx={{ mb: 2 }} variant='filled' severity='warning'>
            <AlertTitle>Note</AlertTitle>
            This project is no more active!
          </Alert>
        )}
        {(isProjectOwner || +(budget ?? 0) > 0) && (
          <Stack direction='row' alignItems='center' justifyContent='space-between' pb={2}>
            {+(budget ?? 0) > 0 && (
              <Typography variant='body1' sx={{ fontWeight: '600' }}>
                Budget
              </Typography>
            )}
            {isProjectOwner && (
              <Tooltip title='You manage this project'>
                <Chip variant='filled' color='secondary' label='Your Project' />
              </Tooltip>
            )}
          </Stack>
        )}

        {+(budget ?? 0) > 0 && (
          <Typography
            variant='body1'
            sx={{ fontWeight: 500, display: 'inline-flex', alignItems: 'center' }}
          >
            {formatCurrency(budget?.toString())}{' '}
            <Typography color='GrayText' variant='body2' ml={1}>
              (Fixed Price)
            </Typography>
          </Typography>
        )}
      </Box>
      <Box>
        <Typography variant='body1' sx={{ fontWeight: '600' }} pb={2}>
          Description
        </Typography>
        <Typography variant='body2' whiteSpace='pre-line'>
          {description}
        </Typography>
      </Box>
      <Box>
        <Typography variant='body1' sx={{ fontWeight: '600' }} pb={2}>
          Tags
        </Typography>
        <Stack direction='row' alignItems='flex-start' justifyContent='flex-start' flexWrap='wrap'>
          {tags.map((item) => (
            <Chip
              variant='outlined'
              label={item.title}
              key={item.id}
              sx={{ mr: 1, mb: 1, textTransform: 'capitalize' }}
            />
          ))}
        </Stack>
      </Box>
      {show_profile_links && profile_urls && profile_urls.length > 0 && (
        <Box>
          <TextWithInfoPopver
            text='The author of this project shares additional links.'
            anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
            stackProps={{ pb: 2 }}
          >
            <Typography variant='body1' sx={{ fontWeight: '600' }}>
              Additional Info
            </Typography>
          </TextWithInfoPopver>

          <Stack
            direction='column'
            alignItems='flex-start'
            justifyContent='flex-start'
            flexWrap='wrap'
          >
            <Alert severity='warning' sx={{ mb: 3 }}>
              Please use links at your own discretion as we do not verify them for safety.
            </Alert>
            {profile_urls.map((item) => (
              <Stack key={item.value} mb={3}>
                <Typography variant='subtitle2'>{item.urlTitle}</Typography>
                <Typography variant='body2' color='GrayText'>
                  {item.value}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      )}

      <Divider />
      <Box>
        <BasicReportDialog itemId={id} type={ReportFormTypes.project} />
      </Box>
    </Stack>
  );
}

export default ProjectDetails;

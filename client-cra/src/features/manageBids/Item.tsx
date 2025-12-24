import React from 'react';

import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import {
  Alert,
  AlertTitle,
  Box,
  Chip,
  Link,
  ListItemButton,
  ListItemIcon,
  Paper,
  Stack,
  Tooltip,
  Typography,
  colors,
} from '@mui/material';

import { DenseButton, Link as RouterLink } from '@components/UI';
import PopoverMenu from '@components/UI/MoreMenuPopover';
import TextTruncate from '@components/UI/TextTruncate';
import { formattedDate } from '@helpers/date';
import { formatCurrency } from '@utility/currencyFormat';

import { GetAllBidsResponse } from './api';

interface Props {
  data: GetAllBidsResponse;
  onBidUpdate: (e: React.MouseEvent<HTMLElement>, id: string) => any;
  onSeen: (bidId: number) => void;
}

export function BidItem({ data, onBidUpdate, onSeen }: Props) {
  return (
    <Paper
      variant='elevation'
      sx={{
        bgcolor: 'white',
        borderColor: 'border.gray.mid',
        overflow: 'hidden',
        ...(!data.project.is_active && {
          opacity: 0.5,
          transition: 'all 0.27s linear',
          '&:hover': {
            opacity: 1,
          },
        }),
      }}
    >
      <Box>
        {data.is_seen === false && (
          <Stack
            direction='row'
            alignItems='flex-start'
            justifyContent='center'
            sx={{ px: 2, pt: 2 }}
          >
            <Alert
              variant='filled'
              severity='info'
              sx={{
                borderRadius: '1rem',
                width: '100%',
              }}
              action={
                <DenseButton
                  onClick={() => onSeen(data.id)}
                  disableElevation
                  sx={{
                    width: 'max-content',
                    bgcolor: 'background.paper',
                    color: colors.blue[900],
                  }}
                  variant='contained'
                >
                  Mark Seen
                </DenseButton>
              }
            >
              <AlertTitle>Bid Accepted 🥳</AlertTitle>
              <Typography variant='caption'>
                The bid has been accepted by the project&apos;s author. They may contact you through
                the chat.
              </Typography>
            </Alert>
          </Stack>
        )}
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          sx={{ p: 2, pb: 1 }}
        >
          <Box>
            {!data.project.is_active && (
              <Tooltip title='Author deactivated project; no further actions permitted.'>
                <Chip label='Deactivated by author' sx={{ mb: 1 }} color='warning' />
              </Tooltip>
            )}

            <RouterLink href={{ search: `ppi=${data.project.id}` }}>
              <Link underline='hover' sx={{ cursor: 'pointer', maxWidth: '70%' }}>
                <Typography variant='body1' fontWeight={500}>
                  {data.project.title}
                </Typography>
              </Link>
            </RouterLink>
            <Typography variant='caption' color='GrayText' sx={{ display: 'block', mb: 1 }}>
              updated {formattedDate(data.updatedAt)}
            </Typography>
          </Box>

          <Stack direction='row' alignItems='center' justifyContent='space-between' spacing={1}>
            <PopoverMenu>
              <ListItemButton
                sx={{ fontSize: '1rem' }}
                onClick={(e) => onBidUpdate(e, data.project.id)}
              >
                <ListItemIcon>
                  <EditOutlinedIcon />
                </ListItemIcon>
                Update
              </ListItemButton>

              <ListItemButton
                sx={{ color: 'red', fontSize: '1rem' }}
                onClick={(e) => onBidUpdate(e, data.project.id)}
              >
                <ListItemIcon sx={{ color: 'red' }}>
                  <DeleteOutlineOutlinedIcon />
                </ListItemIcon>
                Delete
              </ListItemButton>
            </PopoverMenu>
          </Stack>
        </Stack>
        <Box
          sx={{
            bgcolor: colors.green[50],
            borderColor: colors.green[500],
            borderRadius: '0.5em 0 0 0.5em',
            p: 2,
            ml: 2,
            mb: 2,
          }}
        >
          <Stack direction='row' alignItems='flex-start' justifyContent='space-between'>
            <Stack>
              <Typography variant='caption' color={colors.green[900]}>
                Your Bid
              </Typography>
              <Typography variant='body2' maxWidth='90%'>
                <TextTruncate text={data.description} length={100} />
              </Typography>
            </Stack>

            <Stack direction='column' alignItems='flex-end' justifyContent='flex-start' mt={1}>
              {data.accepted && <Chip label='Accepted' sx={{ mb: 1 }} color='success' />}
              <Typography variant='body1' textAlign='right' fontWeight={600}>
                {formatCurrency(data.amount)}
              </Typography>
              <Typography variant='body2' textAlign='right' whiteSpace='nowrap'>
                {data.time}
              </Typography>
            </Stack>
          </Stack>
        </Box>
      </Box>
    </Paper>
  );
}

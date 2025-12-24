import { useState } from 'react';

import { Chip, IconButton, Paper, Stack, Typography, css, lighten, styled } from '@mui/material';
import moment from 'moment';
import { BiEdit } from 'react-icons/bi';
import { FiMoreHorizontal } from 'react-icons/fi';
import { To } from 'react-router-dom';

import { Link, ScrollableDiv } from '@components/UI';
import TextTruncate from '@components/UI/TextTruncate';
import { formatCurrency } from '@utility/currencyFormat';

import ActionMenu, { MoreMenuProps, Option } from './ActionsMenu';

interface SearchItemProps {
  data: JobPost & { bids_count: number };
  linkTo?: To;
  actionMenuProps?: Partial<MoreMenuProps> & Pick<MoreMenuProps, 'options'>;
  onItemClick?: (option: Option, id: string) => void;
  bordered?: boolean;
  isProjectOwner?: boolean;
}

function SearchItem({
  data,
  linkTo,
  actionMenuProps,
  onItemClick,
  bordered,
  isProjectOwner,
}: SearchItemProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuClose = (item?: Option) => {
    setAnchorEl(null);
    if (item && onItemClick) onItemClick(item, data.id);
  };

  return (
    <Paper
      sx={{
        border: '1px solid #eee',
        p: 2,
        py: 1.5,
        width: '100%',
        bgcolor: '#fff',
        transition: 'all 0.2s linear',
        ...(bordered && {
          border: '1px solid',
          borderColor: 'border.gray.mid',
          bgcolor: '#fff',
          boxShadow: '0 5px 10px rgba(0,0,0,0.1)',
        }),
      }}
    >
      <Stack justifyContent='space-between' direction='row' alignItems='center'>
        <ItemTitleTypography
          isprojectowner={isProjectOwner}
          title='Edit project'
          maxWidth={isProjectOwner ? '90%' : '100%'}
          variant='body1'
          sx={{ color: '#007cc4', fontWeight: '500', textTransform: 'capitalize' }}
        >
          <Link href={linkTo || `/post-editor/${data.id}`}>{data.title}</Link>{' '}
          {isProjectOwner && (
            <IconButton>
              <BiEdit />
            </IconButton>
          )}
        </ItemTitleTypography>

        <Stack justifyContent='flex-end' alignItems='center' direction='row'>
          {actionMenuProps && (
            <>
              <IconButton
                // onMouseEnter={(e) => setAnchorEl(e.currentTarget)}
                size='medium'
                title='Show more options'
                onClick={(e) => setAnchorEl(e.currentTarget)}
              >
                <FiMoreHorizontal />
              </IconButton>
              <ActionMenu
                {...actionMenuProps}
                anchorEl={anchorEl}
                onClose={handleMenuClose}
                onItemClick={handleMenuClose}
                maxWidth='15em'
              />
            </>
          )}
        </Stack>
      </Stack>
      <Stack spacing={2} maxWidth='100%'>
        <Stack spacing={2} direction={'row'} alignItems='center'>
          <Typography variant='caption' color='GrayText'>
            Posted {moment(data.createdAt).fromNow()}
          </Typography>
          <Typography variant='caption' color='GrayText'>
            Fixed Price
          </Typography>

          <Typography variant='caption' color='GrayText'>
            {data?.bids_count <= 0 ? 'No bids' : `${data.bids_count} Bids`}
          </Typography>
        </Stack>

        <Typography
          variant='body2'
          color='#4d525b'
          sx={{
            fontWeight: 400,
            fontSize: '14px',
            whiteSpace: 'pre-line',
            maxWidth: { xs: '100%', md: '80%' },
            pb: 1,
            color: 'GrayText',
          }}
        >
          <TextTruncate text={data.description} ellipsis='(Read more)' />
        </Typography>

        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent='space-between' width='100%'>
          <ScrollableDiv
            boxProps={{ order: { xs: 2, md: 1 } }}
            horizontal
            boxSx={{ width: '100%' }}
            maxHeight='2em'
            minHeight='2em'
          >
            <Stack direction='row' spacing={1} width='70%'>
              {data.is_active === false && (
                <Chip label='Inactive' color='warning' variant='filled' />
              )}

              {data.tags
                ?.filter((item) => item?.id)
                ?.map((item: any) => (
                  <Chip
                    variant='filled'
                    sx={{
                      fontSize: '0.8rem',
                      border: '1px solid',
                      bgcolor: ({ palette }) => lighten(palette.bg.blue.superBlue, 0.3),
                      color: '#fff',
                    }}
                    key={item.id}
                    label={item.name}
                  />
                ))}
            </Stack>
          </ScrollableDiv>
          {!!data.budget && (
            <Typography
              color='HighlightText'
              fontWeight={600}
              order={{ xs: 1, md: 2 }}
              sx={{ mb: { xs: 2, md: 0 } }}
            >
              <Typography variant='caption' mr={0.5}>
                Budget
              </Typography>
              {formatCurrency(data.budget.toString())}
            </Typography>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}

export default SearchItem;

const ItemTitleTypography = styled(Typography)<{ isprojectowner?: boolean }>`
  ${({ isprojectowner }) =>
    isprojectowner &&
    css`
      line-height: 1.8;

      @media (max-width: 768px) {
        line-height: 1.4;
      }
    `}

  & .MuiIconButton-root {
    display: none;
    padding: 0 0;
    font-size: 1.4rem;
  }
  &:hover {
    a {
      text-decoration: underline;
    }
    .MuiIconButton-root {
      display: inline-block;
      color: inherit;
    }
  }
`;

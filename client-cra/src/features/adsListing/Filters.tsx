import React from 'react';

import { Button, Chip, Stack, Typography, styled } from '@mui/material';
import { BsX } from 'react-icons/bs';

import AutocompleteSearch from './Filters/AutocompletSearch';
import HandledCollapse from './Filters/HandledCollapse';

const sortTypes = [
  {
    label: 'Recent',
    value: 'recent',
  },
  {
    label: 'Relevance',
    value: 'relevance',
  },
  {
    label: 'High to Low (₹)',
    value: 'high-to-low',
  },
  {
    label: 'Low to Hight (₹)',
    value: 'high-to-low',
  },
];

function Filters() {
  return (
    <RootStack>
      <Stack direction='row' alignItems='center' justifyContent='space-between'>
        <Typography>Filters</Typography>
        <Button variant='text' endIcon={<BsX />} sx={{ p: 0, m: 0 }}>
          Reset all
        </Button>
      </Stack>

      <Stack spacing={2} mt={3}>
        <AutocompleteSearch />

        <HandledCollapse title='Sort by' defaultOpen>
          <Stack direction='row' flexWrap='wrap'>
            {sortTypes.map((item) => (
              <ChipStyled variant='outlined' label={item.label} key={item.value} />
            ))}
          </Stack>
        </HandledCollapse>
      </Stack>
    </RootStack>
  );
}

export default Filters;

const RootStack = styled(Stack)(({ theme }) => ({
  height: '100dvh',
  background: theme.palette.common.white,
  padding: theme.spacing(2),
  paddingLeft: theme.spacing(2.6),
  paddingRight: theme.spacing(2.6),
}));

const ChipStyled = styled(Chip)(({ theme }) => ({
  marginBottom: '0.5rem',
  marginRight: '0.5rem',
  borderRadius: theme.shape.borderRadius + 5,
  fontSize: '0.9rem',
}));

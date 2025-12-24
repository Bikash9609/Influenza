import React from 'react';

import { Container, FormControl, FormControlLabel, Stack, Typography } from '@mui/material';

import Checkbox from '../../components/Checkbox';

function Search() {
  return (
    <Container maxWidth='lg' sx={{ py: 2 }}>
      <Stack direction='row'>
        <Stack
          sx={{ background: '#fff', mr: 2, p: 3, pt: 0 }}
          width='300px'
          minHeight='calc(100vh - 90px)'
          spacing={2}
        >
          <Typography pt={2} variant='h5' color='GrayText'>
            Filters
          </Typography>

          <FormControl>
            {['item 1', 'item 2', 'item 3', 'item 5', 'item 6'].map((item) => (
              <FormControlLabel key={item} control={<Checkbox />} label={item} />
            ))}
          </FormControl>
        </Stack>
        <Stack spacing={0.05} width='100%'>
          <Stack
            alignItems='center'
            direction={'row'}
            sx={{
              p: 2,
              bgcolor: '#fff',
              boxShadow: '0 2px 3px rgba(0,0,0,0.08)',
              border: '1px solid #eee',
              mb: 0.5,
            }}
          >
            <Typography>
              Search Result For <strong>&quot;WordPress&quot;</strong>
            </Typography>
            <Typography ml={2} color='GrayText' variant='subtitle2'>
              Found 20 Results
            </Typography>
          </Stack>
          {/* <SearchItem linkTo='/' data={} /> */}
        </Stack>
      </Stack>
    </Container>
  );
}

export default Search;

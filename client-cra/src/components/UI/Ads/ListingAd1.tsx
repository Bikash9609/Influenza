import { useEffect } from 'react';

import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Button, Stack } from '@mui/material';

export function ListingAd1() {
  useEffect(() => {
    const ads = document.getElementsByClassName('adsbygoogle').length;
    for (let i = 0; i < ads; i++) {
      try {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        (adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error('Google ads error', e);
      }
    }
  }, []);

  return (
    <Stack
      sx={{
        height: '10em',
        width: '100%',
        border: '1px solid #eee',
        bgcolor: 'white',
        mt: 2,

        boxSizing: 'border-box',
      }}
      boxShadow={'0 5px 10px rgba(0,0,0,0.1)'}
      className='ad-container'
    >
      <ins
        className='adsbygoogle'
        style={{ display: 'block' }}
        data-ad-format='auto'
        data-ad-layout-key='-gw-3+1f-3d+2z'
        data-ad-client='ca-pub-4115661358476972'
        data-ad-slot='8584597569'
        data-full-width-responsive='true'
      ></ins>
      <Stack
        direction='row'
        alignItems='flex-start'
        borderTop='1px solid'
        borderColor='border.gray.mid'
        sx={{ px: 1, py: 0.5 }}
      >
        <Button
          color='inherit'
          sx={{ color: 'GrayText', fontSize: '0.8rem', mx: 0, p: 0 }}
          variant='text'
          size='small'
          startIcon={<InfoOutlinedIcon />}
        >
          Advertisement
        </Button>
      </Stack>
    </Stack>
  );
}

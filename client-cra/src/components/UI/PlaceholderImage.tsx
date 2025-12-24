import React from 'react';

import { colors, styled } from '@mui/material';

export function PlaceholderImage() {
  return (
    <Root>
      <div className='content'>
        <img src={'/logo_512x512.png'} alt='Logo' className='logo' />
      </div>
    </Root>
  );
}

const Root = styled('div')`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 1rem;
  border-radius: 0.6rem;
  background-color: ${colors.blueGrey[50]}; /* Gray background color */

  .content {
    text-align: center;
    background-color: ${colors.blueGrey[50]}; /* Gray background color */
    border-radius: 50%;
    width: 4.8rem;
    height: 4.8rem;
  }

  .logo {
    /* Set the fixed size for the logo */
    /* You can adjust the dimensions as needed */
    width: 4.8rem;
    height: 4.8rem;
    background-color: transparent;
    border-radius: 50%;
    filter: grayscale(100%);
  }
`;

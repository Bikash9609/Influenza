import React, { PropsWithChildren } from 'react';

import { GlobalStyles, styled } from '@mui/material';

export const Container = styled('div')<Pick<PageProps, 'whiteBackground'>>`
  background-color: ${({ whiteBackground }) => (whiteBackground ? '#fff' : '#E8EBEE')};
  min-height: calc(100dvh - 64px);
`;

interface PageProps {
  whiteBackground?: boolean;
  children: React.ReactElement[] | React.ReactElement;
}

function Page({ children, whiteBackground }: PropsWithChildren<PageProps>) {
  return (
    <Container whiteBackground={whiteBackground}>
      {children}
      <GlobalStyles
        styles={{
          body: {
            backgroundColor: whiteBackground ? '#fff' : '#E8EBEE',
          },
        }}
      />
    </Container>
  );
}

export default Page;

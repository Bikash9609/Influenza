import { PropsWithChildren } from 'react';

import { Box, BoxProps, styled } from '@mui/material';

interface Props {
  rootContainerProps?: BoxProps & { [x: string]: any };
  contentBoxProps?: BoxProps & { [x: string]: any };
}
export function BlurrBg({
  children,
  contentBoxProps,
  rootContainerProps,
}: PropsWithChildren<Props>) {
  return (
    <Root sx={rootContainerProps}>
      <Box className='content' sx={contentBoxProps}>
        {children}
      </Box>
    </Root>
  );
}

const Root = styled(Box)`
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(45deg, #638dff, #007bff);
    opacity: 0.7; /* Adjust the opacity as needed */
    backdrop-filter: blur(10px);
  }

  & .content {
    height: 100%;
    position: relative;
    z-index: 1; /* Ensure content is above the pseudo-element */
    background: linear-gradient(45deg, #fefefe37, #ffffff78);
  }
`;

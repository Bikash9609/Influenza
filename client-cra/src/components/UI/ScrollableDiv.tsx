import React from 'react';

import { Box, BoxProps, SxProps } from '@mui/material';

interface ScrollableDivProps {
  children: React.ReactNode;
  maxHeight?: number | string;
  minHeight?: number | string | string[] | number[];
  boxSx?: SxProps;
  showScrollBar?: boolean;
  horizontal?: boolean;
  boxProps?: BoxProps;
}

const ScrollableDiv: React.FC<ScrollableDivProps> = ({
  children,
  maxHeight,
  minHeight,
  boxSx,
  showScrollBar,
  horizontal,
  boxProps,
}) => {
  return (
    <Box
      sx={{
        ...boxSx,
        maxHeight: maxHeight ?? '100vh',
        minHeight: minHeight ?? '100vh',

        ...(horizontal ? { overflowX: 'auto' } : { overflowY: 'auto' }),
        scrollbarWidth: 'none',
        ...(!showScrollBar && {
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        }),
      }}
      {...boxProps}
    >
      {children}
    </Box>
  );
};

export default ScrollableDiv;

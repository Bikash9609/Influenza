import * as React from 'react';

import { IconButton, Tooltip } from '@mui/material';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import { BsFilter } from 'react-icons/bs';

export function BottomFilterDrawer({ children }: React.PropsWithChildren) {
  const [state, setState] = React.useState<boolean>(false);

  const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event &&
      event.type === 'keydown' &&
      ((event as React.KeyboardEvent).key === 'Tab' ||
        (event as React.KeyboardEvent).key === 'Shift')
    ) {
      return;
    }

    setState(open);
  };

  return (
    <Box sx={{ display: { xs: 'block', md: 'none' } }}>
      <Tooltip title='Filter'>
        <IconButton onClick={toggleDrawer(true)}>
          <BsFilter />
        </IconButton>
      </Tooltip>
      <SwipeableDrawer
        anchor='bottom'
        open={state}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
      >
        <Box
          sx={{ width: '100%' }}
          role='presentation'
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          {children}
        </Box>
      </SwipeableDrawer>
    </Box>
  );
}

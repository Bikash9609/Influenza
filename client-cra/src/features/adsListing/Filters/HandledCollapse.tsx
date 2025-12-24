import React, { PropsWithChildren, useCallback, useState } from 'react';

import { Box, Collapse, Divider, IconButton, Stack, Typography } from '@mui/material';
import { BsChevronDown, BsChevronUp } from 'react-icons/bs';

type Props = {
  title: string;
  defaultOpen?: boolean;
};

function HandledCollapse({ title, children, defaultOpen }: PropsWithChildren<Props>) {
  const [expanded, setExpanded] = useState(!!defaultOpen);

  const _handleExpandedToggle = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  return (
    <Box>
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='space-between'
        onClick={_handleExpandedToggle}
        sx={{ py: 2, cursor: 'pointer' }}
      >
        <Typography
          variant='body2'
          sx={{
            fontSize: '0.8rem',
            fontWeight: 500,
            color: (theme) => theme.palette.text.secondary,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </Typography>
        <IconButton size='small' sx={{ fontSize: '0.95rem' }}>
          {expanded ? <BsChevronUp /> : <BsChevronDown />}{' '}
        </IconButton>
      </Stack>
      <Collapse in={expanded} timeout='auto'>
        {children}
      </Collapse>
      {!expanded && <Divider variant='fullWidth' />}
    </Box>
  );
}

export default HandledCollapse;

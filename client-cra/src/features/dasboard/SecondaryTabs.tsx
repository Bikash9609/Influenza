import React from 'react';

import { Box, Tab, Tabs, TabsProps, colors, styled } from '@mui/material';

import { BlurrBg } from '@components/UI';
import { OptionsListItem } from '@helpers/generateOptions';

type Props = TabsProps & { options: OptionsListItem[] };

function SecondaryTabs({ value, onChange, options }: Props) {
  return (
    <BlurrBg rootContainerProps={{ overflow: 'unset' }}>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: colors.blue[50],
          height: '100%',
        }}
      >
        <TabsStyled value={value} onChange={onChange} aria-label='filter items tabs'>
          {options.map((item) => (
            <Tab key={item.value} value={item.value} label={item.label} />
          ))}
        </TabsStyled>
      </Box>
    </BlurrBg>
  );
}

export default SecondaryTabs;

const TabsStyled = styled(Tabs)(({ theme }) => ({
  paddingLeft: theme.spacing(8),
  borderTop: '1px solid',
  borderColor: theme.palette.border.gray.light,

  '& .MuiTab-root': {
    color: theme.typography.overline.color,
    '&.Mui-selected': {
      color: theme.palette.text.primary,
    },
  },

  '& .MuiTabs-indicator': {
    borderRadius: theme.shape.borderRadius + 10,
    height: '2px',
  },
}));

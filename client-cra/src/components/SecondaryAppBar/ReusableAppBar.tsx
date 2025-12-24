import React, { useEffect } from 'react';

import {
  Box,
  Container,
  Tab,
  TabProps,
  Tabs,
  Typography,
  colors,
  lighten,
  styled,
} from '@mui/material';
import { isEqual } from 'lodash';

import useRouter from '@hooks/useRouter';

export interface ReusableTabsItemsProps {
  title: React.ReactNode | string;
  value: string;
  id: number;
  icon?: TabProps['icon'];
}
interface Props {
  tabs: ReusableTabsItemsProps[];
}

export function ReusableTabs({ tabs }: Props) {
  const { pathname, push } = useRouter();
  const [value, setValue] = React.useState<string>('/');

  const handleChange = (_t: unknown, newValue: string) => {
    push(newValue);
  };

  useEffect(() => {
    if (!isEqual(pathname, value)) {
      setValue(pathname);
    }
  }, [pathname, value]);

  return (
    <Box
      sx={{
        borderBottom: 1,
        px: { xs: 0, md: 3 },
        borderColor: 'divider',
        position: 'sticky',
        top: 0,
        zIndex: 11,
        bgcolor: 'bg.blue.superBlue',
        borderTop: ({ palette }) => `1px solid ${lighten(palette.bg.blue.superBlue, 0.23)}`,
      }}
    >
      <Container maxWidth='lg'>
        <StyledTabs
          variant='scrollable'
          value={value}
          onChange={handleChange}
          aria-label='Project info tabs'
        >
          {tabs.map((item, index) => (
            <StyledTab
              key={item.id}
              value={item.value}
              label={item.title}
              icon={item.icon}
              iconPosition='start'
              {...a11yProps(index)}
            />
          ))}
        </StyledTabs>
      </Container>
    </Box>
  );
}

const StyledTabs = styled(Tabs)``;

const StyledTab = styled(Tab)`
  color: rgba(255, 255, 255, 0.75);
  min-height: 3rem;
  min-width: 8rem;

  &.Mui-selected {
    background: ${({ theme }) =>
      `linear-gradient(to top,${lighten(theme.palette.bg.blue.superBlue, 0.1)}, ${
        theme.palette.bg.blue.superBlue
      })`};
    & .MuiTypography-root {
      color: ${({ theme }) => theme.palette.primary.light};
    }
  }
`;

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

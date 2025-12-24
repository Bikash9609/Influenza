import React, { useEffect, useMemo, useState } from 'react';

import { Alert, Box, Tab, Tabs, Typography, colors } from '@mui/material';

import AddBid from '@features/manageProject/AddBid';
import useRouter from '@hooks/useRouter';

import AcceptedBids from './AceeptedBids';
import ProjectBids from './ProjectBids';

export interface BidsPanelProps {
  id: string;
  isProjectOwner: boolean;
  isActive: boolean;
}

function BidsPanel({ id, isActive, isProjectOwner }: BidsPanelProps) {
  const { queryEntries, query, push } = useRouter();
  const [value, setValue] = React.useState(0);

  const [disableTabsSwitch, setDisableTabsSwitch] = useState(false);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    query.set('activeTab', newValue.toString());
    push({ search: query.toString() });
  };

  const tabs = useMemo(() => {
    const items = [];

    if (!isProjectOwner) {
      items.push({
        title: 'Your Bid',
        component: (
          <Box>
            <AddBid
              disabled={!isActive}
              onFormShowChange={setDisableTabsSwitch}
              id={id}
              afterAdd={() =>
                new Promise((resolve) => {
                  resolve();
                })
              }
            />
          </Box>
        ),
      });
    }

    items.push({
      title: 'Accepted Bids',
      component: (
        <Box>
          <AcceptedBids isActive={isActive} id={id} isProjectOwner={isProjectOwner} />
        </Box>
      ),
    });
    items.push({
      title: 'All Bids',
      component: <ProjectBids isActive={isActive} id={id} isProjectOwner={isProjectOwner} />,
    });

    return items;
  }, [id, isActive, isProjectOwner]);

  useEffect(() => {
    if (!Number.isNaN(+queryEntries.activeTab) && value !== +queryEntries.activeTab) {
      setValue(+queryEntries.activeTab ?? 0);
    }
  }, [queryEntries.activeTab, value]);

  return (
    <>
      <Box
        sx={{
          borderBottom: 1,
          px: 3,
          borderColor: 'divider',
          position: 'sticky',
          top: 0,
          zIndex: 11,
          height: { xs: '4rem', md: '2.6em' },
          mt: '0.45em',
          bgcolor: { xs: 'bg.blue.aliceBlue', md: 'white' },
          py: { xs: 2, md: 0 },
        }}
      >
        <Tabs
          variant='scrollable'
          value={value}
          onChange={handleChange}
          aria-label='Project info tabs'
          // disabled={disableTabsSwitch}
        >
          {tabs.map((item, index) => (
            <Tab
              disabled={disableTabsSwitch}
              key={item.title}
              label={item.title}
              {...a11yProps(index)}
            />
          ))}
        </Tabs>
      </Box>

      {disableTabsSwitch && (
        <Alert severity='info'>You cannot switch tabs while editing your bid</Alert>
      )}

      {tabs.map((item, index) => (
        <TabPanel key={item.title} value={value} index={index}>
          {item.component}
        </TabPanel>
      ))}
    </>
  );
}

export default BidsPanel;

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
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

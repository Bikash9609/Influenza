import React from 'react';

import { Box, Button, Tab, Tabs, Tooltip, Typography } from '@mui/material';
import { BiLinkExternal } from 'react-icons/bi';

import { Link } from '@components/UI';
import { AppRoutePaths } from '@constants/appRoutes';
import { withSlashPrefix } from '@helpers/router';
import useRouter from '@hooks/useRouter';

import { BidsPanelProps } from './BidsPanel';
import ProjectDetails from './ProjectDetails';

interface Props {
  data: JobPostComplete;
}

function ProjectTabs({ data, isProjectOwner }: Props & Pick<BidsPanelProps, 'isProjectOwner'>) {
  const { push } = useRouter();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const tabs = ['Project info'];

  return (
    <>
      <Box
        sx={{
          borderBottom: 1,
          px: 3,
          borderColor: 'divider',
          position: 'sticky',
          top: 0,
          bgcolor: 'white',
          height: '2.6em',
        }}
      >
        <Tabs value={value} onChange={handleChange} aria-label='Project info tabs'>
          {tabs.map((item, index) => (
            <Tab key={item} label={item} {...a11yProps(index)} />
          ))}
          {isProjectOwner && (
            <Link newTab href={withSlashPrefix(AppRoutePaths.postEditor({ id: data.id }))}>
              <Tooltip title='Edit Project Info'>
                <Button
                  variant='text'
                  sx={{
                    textTransform: 'capitalize',
                    color: 'GrayText',
                    px: 3,
                    borderRadius: 0,
                    py: '0.56em',
                  }}
                  endIcon={<BiLinkExternal />}
                >
                  Edit Info
                </Button>
              </Tooltip>
            </Link>
          )}
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <ProjectDetails
          isProjectOwner={isProjectOwner}
          description={data.description}
          tags={data.tags}
          budget={data.budget}
          profile_urls={data.user?.profile_urls}
          show_profile_links={data.show_profile_links}
          id={data.id}
          is_active={data.is_active}
        />
      </TabPanel>
    </>
  );
}

export default ProjectTabs;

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

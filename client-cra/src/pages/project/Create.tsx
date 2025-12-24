import { useEffect } from 'react';

import { Helmet } from 'react-helmet-async';

import analytics from '@helpers/analytics';

import Page from '../../components/Page';
import CreateProjectContainer from '../../features/createProject';

export const CreateProject = () => {
  useEffect(() => {
    analytics.internals.sendData({ hitType: 'pageviewstart', page: 'CreateProject' });
  }, []);

  return (
    <Page whiteBackground>
      <Helmet>
        <title>Create Project | Frulow</title>
      </Helmet>
      <CreateProjectContainer />
    </Page>
  );
};

export default CreateProject;

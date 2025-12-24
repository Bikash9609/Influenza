import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import MyJobsContainer from '@features/myJobs';

export const MyJobsPage = () => {
  return (
    <Page>
      <Helmet>
        <title>My Jobs | Frulow</title>
      </Helmet>
      <MyJobsContainer />
    </Page>
  );
};

export default MyJobsPage;

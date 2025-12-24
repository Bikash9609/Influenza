import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { DashboardContainer } from '@features/dasboard';

export const DashboardPage = () => {
  return (
    <Page>
      <Helmet>
        <title>Dashboard | Frulow</title>
      </Helmet>
      <DashboardContainer />
    </Page>
  );
};

export default DashboardPage;

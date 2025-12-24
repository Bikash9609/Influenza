import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { ManageBidsContainer } from '@features/manageBids';

export const ManageProjectBidsPage = () => {
  return (
    <Page>
      <Helmet>
        <title>Your Bids | Frulow</title>
      </Helmet>
      <ManageBidsContainer />
    </Page>
  );
};

export default ManageProjectBidsPage;

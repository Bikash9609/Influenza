import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { AdsListingContainer } from '@features/adsListing';

export const AdsListingPage = () => {
  return (
    <Page>
      <Helmet>
        <title>Listings | Frulow</title>
      </Helmet>
      <AdsListingContainer />
    </Page>
  );
};

export default AdsListingPage;

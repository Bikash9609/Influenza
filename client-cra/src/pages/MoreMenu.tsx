import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { MoreMenuContainer } from '@features/moreMenu';

export const MoreMenuPage = () => {
  return (
    <Page whiteBackground>
      <Helmet>
        <title>Menu | Frulow</title>
      </Helmet>
      <MoreMenuContainer />
    </Page>
  );
};

export default MoreMenuPage;

import React from 'react';

import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { LinkFooter } from '@components/UI';
import UserGuidelines from '@features/toc/UserGuidelines';

const UserGuidelinesPage: React.FunctionComponent = () => {
  return (
    <Page whiteBackground>
      <Helmet>
        <title>Terms & Conditions | Frulow</title>
        <meta name='description' content='Elevation above you.' />
      </Helmet>
      <UserGuidelines />
      <LinkFooter />
    </Page>
  );
};

export default UserGuidelinesPage;

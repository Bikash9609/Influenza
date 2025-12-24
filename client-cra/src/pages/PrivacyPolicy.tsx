import React from 'react';

import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { LinkFooter } from '@components/UI';
import PrivacyPolicy from '@features/toc/PrivacyPolicy';

const PrivacyPolicyPage: React.FunctionComponent = () => {
  return (
    <Page whiteBackground>
      <Helmet>
        <title>Privacy Policy | Frulow</title>
        <meta name='description' content='Elevation above you.' />
      </Helmet>
      <PrivacyPolicy />
      <LinkFooter />
    </Page>
  );
};

export default PrivacyPolicyPage;

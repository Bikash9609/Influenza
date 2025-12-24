import React from 'react';

import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { LinkFooter } from '@components/UI';
import TermsofConditions from '@features/toc/TermsofConditions';

const TermsofConditionsPage: React.FunctionComponent = () => {
  return (
    <Page whiteBackground>
      <Helmet>
        <title>Terms & Conditions | Frulow</title>
        <meta name='description' content='Elevation above you.' />
      </Helmet>
      <TermsofConditions />
      <LinkFooter />
    </Page>
  );
};

export default TermsofConditionsPage;

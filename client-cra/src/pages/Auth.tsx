import React, { useEffect } from 'react';

import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { LinkFooter } from '@components/UI';
import AuthContainer from '@features/auth';
import analytics from '@helpers/analytics';

const Auth: React.FunctionComponent = () => {
  useEffect(() => {
    analytics.authPageAnonymouySessionState(false);

    return () => {
      analytics.authPageAnonymouySessionState(true);
    };
  }, []);
  return (
    <Page whiteBackground>
      <Helmet>
        <title>Login | Frulow</title>
        <meta name='description' content='Elevation above you.' />
      </Helmet>
      <AuthContainer />
      <LinkFooter />
    </Page>
  );
};

export default Auth;

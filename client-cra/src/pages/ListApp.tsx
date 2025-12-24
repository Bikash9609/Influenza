import React from 'react';

import { Helmet } from 'react-helmet-async';

import Page from '../components/Page';
import { ListAppContainer } from '../features/listApp';

export const ListAppPage = () => {
  return (
    <Page>
      <Helmet>
        <title>Frulow | Home</title>
      </Helmet>
      <ListAppContainer />
    </Page>
  );
};

export default ListAppPage;

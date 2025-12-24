import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import { CreateProjectFab } from '@components/UI';
import HomeContainer from '@features/home';

export const HomePage = () => {
  return (
    <Page>
      <Helmet>
        <title>Frulow | Home</title>
      </Helmet>
      <HomeContainer />
      <CreateProjectFab />
    </Page>
  );
};

export default HomePage;

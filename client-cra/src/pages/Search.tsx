import { Helmet } from 'react-helmet-async';

import Page from '../components/Page';
import SearchContainer from '../features/search/Search';

const Search = () => {
  return (
    <Page>
      <Helmet>
        <title>Search | Frulow</title>
      </Helmet>
      <SearchContainer />
    </Page>
  );
};

export default Search;

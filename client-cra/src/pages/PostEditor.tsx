import { Helmet } from 'react-helmet-async';
import { useLoaderData } from 'react-router-dom';

import Page from '@components/Page';
import PostEditor from '@features/postEditor';

export const PostEditorPage = () => {
  const data = useLoaderData() as { package: JobPost };

  return (
    <Page whiteBackground>
      <Helmet>
        <title>Edit Post | Frulow</title>
      </Helmet>
      <PostEditor data={data.package} />
    </Page>
  );
};

export default PostEditorPage;

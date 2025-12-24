import { useLoaderData } from 'react-router-dom';

import Page from '@components/Page';
import ManageProjectContainer from '@features/manageProject';

export const ManageProjectPage = () => {
  const data = useLoaderData() as { package: JobPostComplete };
  return (
    <Page whiteBackground>
      <ManageProjectContainer data={data.package} />
    </Page>
  );
};

export default ManageProjectPage;

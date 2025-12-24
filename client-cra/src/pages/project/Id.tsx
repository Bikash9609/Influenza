import { Helmet } from 'react-helmet-async';

import Page from '@components/Page';
import ProjectDetailsContainer from '@features/projectDetails';

const ProjectDetails = (props: any) => {
  return (
    <Page>
      <Helmet>
        <title>{props.data.title} | Frulow</title>
      </Helmet>
      <ProjectDetailsContainer data={props.data} />
    </Page>
  );
};

// export const getServerSideProps = async (context) => {
//   const { params } = context;
//   const result = await API.getProject(params.id as string);
//   if (!result.package) return { notFound: true };
//   return { props: { data: result.package } };
// };

export default ProjectDetails;

import { useQuery } from '@tanstack/react-query';

import queryKeys from '@constants/queryKeys';
import { getProject } from '@features/projectDetails/api';
import useRouter from '@hooks/useRouter';
import useSnackbar from '@hooks/useSnackbar';

interface UseProjectPreview {
  disableProjectQuery?: boolean;
}

function useProjectPreview({ disableProjectQuery }: UseProjectPreview = {}) {
  const { triggerSnack } = useSnackbar();
  const { queryEntries, push, replace } = useRouter();

  const projectQuery = useQuery(
    [queryKeys.getProjectPreview, { project_id: queryEntries.ppi }],
    () => getProject(queryEntries.ppi as string),
    {
      retry: 0,
      retryDelay: 20,
      enabled: !!(queryEntries.ppi && !disableProjectQuery),
      onError: () => {
        replace('/');
        triggerSnack({ title: 'Error loading project' });
      },
    }
  );

  const handleGoBack = () => {
    push({ search: '' });
  };

  return { projectQuery, projectId: queryEntries.ppi, handleGoBack };
}

export default useProjectPreview;

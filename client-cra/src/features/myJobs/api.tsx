import API from '@axios';

type IMyJobsResponse = {
  projects: JobPost[];
  filters: {
    skills: Tag[];
  };
};

export const getMyJobs = async (skills: Tag[]) => {
  const result = await API.get<IMyJobsResponse>({
    url: '/project',
    params: { skills: skills.map((item) => item.id) },
  });
  return result.data;
};

export const deleteJobPost = async (id: string) => {
  const result = await API.Delete<never>({
    url: `/project/${id}`,
  });
  return result.data;
};

export const updatePostProfileLinksVisibility = async (projectId: string) => {
  const result = await API.post<Pick<JobPostComplete, 'show_profile_links'>>({
    url: `/project/${projectId}/toggle_show_links`,
  });
  return result.data;
};

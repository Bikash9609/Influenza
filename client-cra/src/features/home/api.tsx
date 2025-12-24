import API from '../../_axios';
import { PATHS } from '../../constants/urls';

export type IMyJobsResponse = {
  projects: (JobPost & { bids_count: number })[];
  filters: {
    skills: any[];
  };
  count: number;
  size: number;
};

export const getProjectSuggestions = async (
  skills: Tag[],
  page: number,
  keyword: string | null,
  sortBy: string
) => {
  const result = await API.get<IMyJobsResponse>({
    url: PATHS.getSuggestedPosts,
    params: { skills: skills.map((item) => item.id), page, keyword, sort_by: sortBy },
  });
  return result.data;
};

export default { getProjectSuggestions };

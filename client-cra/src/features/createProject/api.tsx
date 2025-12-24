import API from '../../_axios';
import { PATHS } from '../../constants/urls';

interface CreatePostArgs {
  title: string;
  description: string;
  tags: Tag[];
  budget?: string | number;
  country?: string;
}

export async function createPost(data: CreatePostArgs) {
  const payload = {
    title: data.title,
    description: data.description,
    tags: data.tags,
    budget: data.budget,
    country: data.country,
  };
  const result = await API.put({ url: '/project', data: payload });
  return result.data;
}

export const getTagsSuggestion = async (keyword: string) => {
  try {
    const result = await API.get<AutocompleteOption[]>({
      url: PATHS.getTagsSuggestion,
      params: { keyword },
    });
    return result.data.package;
  } catch (error) {
    return [];
  }
};

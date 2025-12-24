import API from '../../_axios';

export async function fetchPostPrefills(id: string) {
  const result = await API.get<JobPost>({ url: `/project/${id}` });
  return result.data;
}

export async function updatePost(id: string, data: any) {
  const result = await API.post<JobPost[]>({ url: `/project/${id}`, data });
  return result.data;
}

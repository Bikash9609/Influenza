import API from '../../_axios';

export async function getProject(id: string, { token }: Partial<{ token: string }> = {}) {
  const result = await API.get<JobPostComplete>({
    url: `/project/${id}`,
    params: { getUserDetails: true },
    customToken: token,
  });
  if (!result.data.package) throw new Error('No Such Project');
  return result.data;
}

export interface IAddBid {
  id: string;
  description: string;
  amount: string | number;
  time: string;
}

async function addProjectBid({ id, ...post }: IAddBid) {
  const result = await API.put<never>({
    url: `/project/${id}/bid`,
    data: post,
  });
  return result.data;
}

interface ProjectBids {
  count: number;
  rows: Bid[];
}

async function getBidByProject(id: string, offset?: number) {
  const result = await API.get<ProjectBids>({
    url: `/project/${id}/bid`,
    params: {
      offset,
    },
  });
  return result.data;
}

async function getUserBidOnProject(id: string) {
  const result = await API.get<Bid | null>({
    url: `/project/${id}/existing_bid`,
  });
  return result.data;
}

async function updateUserBidOnProject({
  id,
  bidId,
  ...post
}: IAddBid & { bidId: string | number }) {
  const result = await API.post<Bid | null>({
    url: `/project/${id}/bid/${bidId}`,
    data: post,
  });
  return result.data;
}

async function deleteUserBidOnProject({ id, bidId }: { id: string; bidId: string | number }) {
  const result = await API.Delete<Bid | null>({
    url: `/project/${id}/bid/${bidId}`,
  });
  return result.data;
}

export default {
  getProject,
  addProjectBid,
  getBidByProject,
  getUserBidOnProject,
  updateUserBidOnProject,
  deleteUserBidOnProject,
};

import API from '../../_axios';
import { PATHS } from '../../constants/urls';

export type GetAllBidsResponse = Pick<
  Bid,
  | 'id'
  | 'description'
  | 'accepted'
  | 'amount'
  | 'updatedAt'
  | 'owner'
  | 'status'
  | 'time'
  | 'is_seen'
> & { project: Pick<JobPost, 'id' | 'budget' | 'title' | 'is_active'> };

export const getAllBids = async () => {
  const result = await API.get<GetAllBidsResponse[]>({
    url: PATHS.getAllBids,
  });
  return result.data;
};

interface MarkBidParams {
  bidId: number;
}

export const markBidSeen = async ({ bidId }: MarkBidParams) => {
  const result = await API.post<{ is_seen: boolean }>({
    url: `${PATHS.markBidSeen}/${bidId}`,
  });
  return result.data;
};

export const markAllBidSeen = async () => {
  const result = await API.post<{ is_seen: boolean }>({
    url: `${PATHS.markAllBidsSeen}`,
  });
  return result.data;
};

export default { getAllBids, markBidSeen, markAllBidSeen };

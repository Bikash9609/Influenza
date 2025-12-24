import API from '@axios';

interface BidWithUse extends Bid {
  user: Pick<UserInfo, 'first_name' | 'last_name' | 'id'>;
}

interface ProjectBids {
  count: number;
  rows: BidWithUse[];
}

async function getBidByProjectWithUserDetails(id: string, offset?: number, sort?: string) {
  const result = await API.get<ProjectBids>({
    url: `/bid/${id}`,
    params: {
      offset,
      sort,
    },
  });
  return result.data;
}

export interface GenerateChatRoom {
  project_id: string | number;
  bid_id: number | string;
}
export async function generateOrFetchChatRoom({ project_id, bid_id }: GenerateChatRoom) {
  const result = await API.post<ChatRoom & { existing?: boolean }>({
    url: `/chat_room/${project_id}/${bid_id}`,
  });
  return result.data;
}

export interface PostAcceptBidPayload {
  project_id: string | number;
  bid_id: number | string;
}
export async function postAcceptBid({ project_id, bid_id }: PostAcceptBidPayload) {
  const result = await API.post<never>({
    url: `/bid/${project_id}/${bid_id}/accept`,
  });

  return result.data;
}

export async function getAcceptedBids({ project_id }: Pick<GenerateChatRoom, 'project_id'>) {
  const result = await API.get<BidWithUse[]>({
    url: `/bid/${project_id}/bids/accepted`,
  });
  return result.data;
}

export default {
  postAcceptBid,
  getAcceptedBids,
  getBidByProjectWithUserDetails,
  generateOrFetchChatRoom,
};

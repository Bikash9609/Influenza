import API from '@axios';

interface GetThreadDetails {
  threadId: string;
}

export async function getThreadDetails({ threadId }: GetThreadDetails) {
  const result = await API.get<ThreadDetail & { token: string } & { bid: Bid }>({
    url: `/chat_room/${threadId}`,
  });
  return result.data;
}

interface GetChatHistory {
  threadId: string;
  cursor?: string | number | null;
}

export interface ChatHistoryResponse {
  count: number;
  rows: Chat[];
  size: number;
}

export async function getChatHistory({ threadId, cursor }: GetChatHistory) {
  const result = await API.get<ChatHistoryResponse>({
    url: `/chat/${threadId}`,
    params: { cursor },
  });
  return result.data;
}

export async function getActiveChatRooms() {
  const result = await API.get<ThreadDetail[]>({
    url: `/chat_room`,
  });
  return result.data;
}

// TODO: stale not being used
export async function getUnreadChatCount() {
  const result = await API.get<number>({
    url: `/chat/unread_count`,
  });
  return result.data;
}

export interface UpdateUserParams {
  isOnline: boolean;
}

export async function updateUserStatus({ isOnline }: UpdateUserParams) {
  const result = await API.post<Pick<UserInfo, 'is_online' | 'last_online_time'>>({
    url: '/user/status',
    params: { is_online: isOnline },
  });
  return result.data;
}

export interface UpdateDeleteChatParams {
  threadId: number | string;
  isOwner: boolean;
}

export async function updateDeleteChat({ threadId, isOwner }: UpdateDeleteChatParams) {
  const result = await API.Delete<{ success: boolean }>({
    url: `/chat_room/${threadId}`,
    params: { is_owner: isOwner },
  });
  return result.data;
}

export interface UpdateUserStatusResponse {
  unread_notif: number;
  unread_chat: number;
  updated_status: boolean;
  latest_accepted_bids: number;
}

export async function getUserStats() {
  const result = await API.get<UpdateUserStatusResponse>({
    url: '/user/stats',
  });
  return result.data;
}

export default {
  getChatHistory,
  updateDeleteChat,
  getThreadDetails,
  updateUserStatus,
  getUnreadChatCount,
  getActiveChatRooms,
};

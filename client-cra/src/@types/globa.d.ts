declare module '*.png';
declare module '*.svg';
declare module '*.jpeg';
declare module '*.jpg';

interface Window {
  ReactNativeWebView: {
    postMessage(message: any): void;
    // Add other methods or properties as needed
  };
}

type CallBackFn = (...args: unknown[]) => void;

interface BaseModel {
  createdAt: string;
  updatedAt: string;
}

interface JobPost {
  id: string;
  createdAt: string;
  updatedAt: string;
  user_id: string;
  title: string;
  description: string;
  tags: Tag[];
  show_profile_links: boolean;
  budget?: number;
  country?: string;
  is_active: boolean;
}

interface JobPostComplete extends JobPost {
  user: { full_name: string; profile_urls: ProfileUrls[]; id: string };
}

interface ProfileUrls {
  urlTitle: string;
  value: string;
}

interface UserInfo {
  id: string;
  email?: string;
  first_name: string;
  last_name: string;
  google_id: string;
  profile_urls: null | ProfileUrls[];
  profile_pic_url?: string;
  profile_pic_url_key?: string;
  is_online: boolean;
  last_online_time: string;
  email_verified: boolean;
}

interface AutocompleteOption {
  title: string;
  value: string;
  isNew?: boolean; // Used when frontend needs to create new tag
}

interface Tag {
  title: string;
  id: string;
}

enum ProjectStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

interface Bid extends BaseModel {
  id: number;
  amount: null | string;
  description: string;
  message: null;
  owner: string;
  project_id: string;
  status: ProjectStatus;
  time: string;
  accepted: boolean;
  rejected_at: null | string;
  canceled_at: null | string;
  withdrawn_at: null | string;
  accepted_at: null | string;
  is_seen: boolean;
}

interface Chat extends BaseModel {
  id: number | string;
  message: string;
  user_id: number | string;
  sent_status: boolean;
  seen_status: boolean;
  chat_room_id: string;
  sender_id: number;
  receiver_id?: number;
  chat_type: 'text';
}

interface ChatRoom extends BaseModel {
  id: number | string;
  project_id: number;
  receiver_id: number;
  is_active: number;
  last_message: string;
  last_message_time: string;
  deleted_by_owner: boolean;
  deleted_by_receiver: boolean;
}

interface ThreadDetail extends ChatRoom {
  chats: Chat[];
  project: Pick<JobPost, 'id' | 'title'> & {
    user: Pick<UserInfo, 'first_name' | 'last_name' | 'id' | 'profile_pic_url' | 'profile_urls'>;
  };
  receiver: Pick<UserInfo, 'first_name' | 'last_name' | 'id' | 'profile_pic_url' | 'profile_urls'>;
  is_chat_owner: boolean;
}

type ProfileActivityStatus = 'Online' | 'Typing...' | 'Offline';

interface WithAuthenticationProps {
  user: UserInfo;
  token: string;
}

/***************************
 *        Notification
 ************************* */

type NotificationType =
  | 'bid_added'
  | 'project_created'
  | 'project_deleted'
  | 'new_bid_on_project'
  | 'new_chat_message';

type NotifUserDetailBasic = Pick<UserInfo, 'first_name' | 'id' | 'last_name' | 'profile_pic_url'>;

interface BidRecievedNotifProps {
  total_bids: number;
  latest_bid: { user: NotifUserDetailBasic };
  project: Pick<JobPost, 'title' | 'id'>;
}

interface ChatMessageNotifProps {
  from: NotifUserDetailBasic;
  unread_count: number;
  thread_id: number;
}

type ProjectCreatedNotifProps = Pick<BidRecievedNotifProps, 'project'>;
interface NotificationContent extends BaseModel {
  id: number;
  type: NotificationType;
  details:
    | BidRecievedNotifProps
    | ProjectCreatedNotifProps
    | NotifUserDetailBasic
    | ChatMessageNotifProps;
  is_seen: boolean;
}

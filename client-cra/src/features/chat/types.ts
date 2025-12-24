export interface ChatMessageEvent {
  message: string;
  sentAt: string;
  threadId: string;
  token: string;
}

export interface RecieverStatusEventResult {
  isOnline: boolean;
  isTyping: boolean;
}
export interface RecieverStatusEventBody {
  token: string;
}

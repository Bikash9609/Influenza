import API from '@axios';

export const getAllNotifications = async () => {
  const result = await API.get<NotificationContent[]>({
    url: '/notif',
  });
  return result.data;
};

export const updateAllSeen = async () => {
  const result = await API.post<{ count: number }>({
    url: '/notif',
  });
  return result.data;
};

export const getUnseenCount = async () => {
  const result = await API.get<number>({
    url: '/notif/count',
  });
  return result.data;
};

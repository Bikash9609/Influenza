import API from '../../_axios';
import { PATHS } from '../../constants/urls';

export async function getUserData() {
  const result = await API.get<UserInfo>({ url: PATHS.getUserData });
  return result.data;
}

interface UpdateData {
  firstName: string;
  lastName: string;
  profileUrls: undefined | null | ProfileUrls[];
}
export async function updateUserData(data: UpdateData) {
  const result = await API.post<UserInfo>({
    url: PATHS.updateUserData,
    data: data,
  });
  return result.data;
}
interface UpdateUserProfilePicPayload {
  profile_pic: File;
}
export async function updateUserProfilePic(data: UpdateUserProfilePicPayload) {
  const formData = new FormData();
  formData.append('profile_pic', data.profile_pic);

  const result = await API.post<UserInfo>({
    url: PATHS.updateUserProfilePic,
    data: data,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return result.data;
}

import API from '@axios';

import { PATHS } from '../../constants/urls';
import { saveToken } from '../../helpers';

interface ILoginResponse extends UserInfo {
  token?: string;
}

const googleLogin = async (googleData: any) => {
  try {
    const payload = {
      token: googleData.credential,
      profileObj: googleData.profileObj,
    };
    const res = await API.post<ILoginResponse>({
      url: '/auth/google',
      data: payload,
    });

    if (!res.data?.package || (!res.data.package.token && !res.data.package.id)) {
      throw new Error('Not able to login');
    }

    saveToken(res.data.package.token as string);

    return res.data;
  } catch (error) {
    console.log('ERROR', error);
    throw error;
  }
};

export async function getUserData(token?: string) {
  const result = await API.get<UserInfo>({
    url: PATHS.getUserData,
    customToken: token,
  });
  return result.data.package;
}

export async function userLogout(token?: string) {
  const result = await API.post<never>({
    url: PATHS.userLogout,
    customToken: token,
  });
  return result.data.package;
}

export interface EmailLoginPayload {
  email: string;
  password: string;
}
const emailLogin = async (payload: EmailLoginPayload) => {
  try {
    const res = await API.post<ILoginResponse>({
      url: PATHS.auth.email.login,
      data: payload,
    });

    if (!res.data?.package || (!res.data.package.token && !res.data.package.id)) {
      throw new Error('Not able to login');
    }

    console.log(res.data.package.token);

    saveToken(res.data.package.token as string);

    return res.data;
  } catch (error) {
    console.log('ERROR', error);
    throw error;
  }
};

export interface EmailSignupPayload extends EmailLoginPayload {
  first_name: string;
  last_name: string;
}
const emailSingup = async (payload: EmailSignupPayload) => {
  try {
    const res = await API.post<ILoginResponse>({
      url: PATHS.auth.email.signup,
      data: payload,
    });

    if (!res.data?.package || (!res.data.package.token && !res.data.package.id)) {
      throw new Error('Not able to login');
    }

    saveToken(res.data.package.token as string);

    return res.data;
  } catch (error) {
    console.log('ERROR', error);
    throw error;
  }
};

const resendVerificationEmail = async () => {
  try {
    const res = await API.post<{ success: true }>({
      url: PATHS.auth.resendVerificationEmail,
    });
    return res.data;
  } catch (error) {
    console.log('ERROR', error);
    throw error;
  }
};

const verifyEmail = async (token: string) => {
  try {
    const res = await API.get<{ success: true }>({
      url: PATHS.auth.email.verifyEmail,
      params: {
        token,
      },
    });
    return res.data;
  } catch (error) {
    console.log('ERROR', error);
    throw error;
  }
};

export default {
  googleLogin,
  getUserData,
  userLogout,
  emailSingup,
  emailLogin,
  verifyEmail,
  resendVerificationEmail,
};

import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { AppState } from '@app/store';
import { getToken, removeToken } from '@helpers/index';

import API from './api';

export interface AuthState {
  isUserLogged: boolean;
  userInfo: null | UserInfo;
  loading: boolean;
  token: null | string;
}

const initialState: AuthState = {
  isUserLogged: false,
  userInfo: {
    id: 1,
    last_name: 'something',
    first_name: 'so',
    email: 'someting@email.com',
  } as unknown as any,
  loading: false,
  token: null,
};

export const fetchUserInfo = createAsyncThunk(
  'auth/fetchUserInfo',
  async (token?: string | undefined) => {
    const response = await API.getUserData(token);
    if (!response?.id) {
      localStorage.clear();
      window.location.reload();
    }
    return response;
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async ({ token }: { token?: string } = {}, thunApi) => {
    const response = await API.userLogout(token);
    thunApi.dispatch(authSlice.actions.reset());
    removeToken();
    if (window.ReactNativeWebView)
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'Logout', data: {} }));
    return response;
  }
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUserInfo(state, action: PayloadAction<UserInfo>) {
      state.isUserLogged = true;
      state.loading = false;
      state.userInfo = action.payload;
    },
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    reset(state) {
      state.isUserLogged = false;
      state.userInfo = null;
      state.token = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserInfo.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserInfo.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload ?? null;
        state.isUserLogged = true;
        state.token = !getToken() || getToken() === 'null' ? state.token : getToken();
      })
      .addCase(fetchUserInfo.rejected, (state) => {
        state.loading = false;
        state.userInfo = null;
        state.isUserLogged = false;
        removeToken();
      });
  },
});

export const { reset, setUserInfo, setToken } = authSlice.actions;

export const getIsAuthenticated = (state: AppState) => state.auth.isUserLogged;
export const getUserInfo = (state: AppState) => state.auth.userInfo;
export const getUserToken = (state: AppState) => state.auth.token;
export const getIsAuthLoading = (state: AppState) => state.auth.loading;

export default authSlice.reducer;

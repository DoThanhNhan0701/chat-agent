import { type PayloadAction, createSlice } from '@reduxjs/toolkit';

import { ACCESS_TOKEN, REFRESH_TOKEN } from '@/config/constants';
import type { IUser } from '@/types/auth';
import { cleanClientCookie, setClientCookie } from '@/utils/cookiesStore';

const USER_STORAGE_KEY = 'auth_user';

const getPersistedUser = (): IUser | null => {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as IUser;
  } catch {
    return null;
  }
};

interface Auth {
  loading: boolean;
  user: IUser | null;
  loggingOut: boolean;
}

const initialState: Auth = {
  user: getPersistedUser(),
  loading: false,
  loggingOut: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    actionLogout: (state) => {
      state.user = null;
      localStorage.removeItem(USER_STORAGE_KEY);
      cleanClientCookie();
    },
    actionLogin: (_, action: PayloadAction<{ refresh: string; access: string }>) => {
      setClientCookie(REFRESH_TOKEN, action.payload.refresh, {
        expires: 30,
      });
      setClientCookie(ACCESS_TOKEN, action.payload.access);
    },
    actionSetUser: (state, action: PayloadAction<IUser>) => {
      state.user = action.payload;
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(action.payload));
      } catch {
        // ignore quota errors
      }
    },
  },
});

export const { actionLogout, actionLogin, actionSetUser } = authSlice.actions;

export default authSlice.reducer;

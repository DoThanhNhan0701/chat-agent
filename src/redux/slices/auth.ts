import { type PayloadAction, createAsyncThunk, createSlice, isAnyOf } from '@reduxjs/toolkit';

import { ACCESS_TOKEN, REFRESH_TOKEN } from '@/config/constants';
import { endpoints } from '@/config/endpoints';
import type { IUser } from '@/types/auth';
import { cleanClientCookie, getClientCookie, setClientCookie } from '@/utils/cookiesStore';
import { axiosInstance } from '@/utils/axiosInstance';

export const actionFetchUser = createAsyncThunk('auth/fetchUser', async (_, thunkApi) => {
  try {
    const refreshToken = getClientCookie(REFRESH_TOKEN);
    if (!refreshToken) throw new Error('UNAUTHORIZE');
    const response = await axiosInstance.get(endpoints.INFOR_USER);
    return response.data;
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  }
});

export const actionLogoutUser = createAsyncThunk('auth/logoutUser', async (_, thunkApi) => {
  try {
    await axiosInstance.get(endpoints.LOGOUT);
  } catch (error) {
    return thunkApi.rejectWithValue(error);
  } finally {
    thunkApi.dispatch(actionLogout());
  }
});

interface Auth {
  loading: boolean;
  user: IUser | null;
  loggingOut: boolean;
}

const initialState: Auth = {
  user: null,
  loading: true,
  loggingOut: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    actionLogout: (state) => {
      state.user = null;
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
    },
    actionUpdateUserPermissions: (
      state,
      action: PayloadAction<{
        id_permission: string;
        permission_names: string[];
      }>,
    ) => {
      if (state.user) {
        state.user.id_permission = action.payload.id_permission;
        state.user.permission_names = action.payload.permission_names;
      }
    },
    actionUpdateUserPermissionNames: (state, action: PayloadAction<string[]>) => {
      if (state.user) state.user.permission_names = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(actionFetchUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })
      .addCase(actionFetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(actionFetchUser.rejected, (state) => {
        state.loading = false;
      });

    builder
      .addCase(actionLogoutUser.pending, (state) => {
        state.loggingOut = true;
      })
      .addMatcher(isAnyOf(actionLogoutUser.fulfilled, actionLogoutUser.rejected), (state) => {
        state.loggingOut = false;
      });
  },
});

export const {
  actionLogout,
  actionLogin,
  actionSetUser,
  actionUpdateUserPermissions,
  actionUpdateUserPermissionNames,
} = authSlice.actions;

export default authSlice.reducer;

import axios from 'axios';

import { ACCESS_TOKEN, API_URL, REFRESH_TOKEN } from '@/config/constants';

import { getClientCookie, setClientCookie } from './cookiesStore';
import { store } from '@/redux';
import { actionLogout } from '@/redux/slices/auth';
import { endpoints } from '@/config/endpoints';

const axiosInstance = axios.create({
  baseURL: `${API_URL}`,
  timeout: 60000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = getClientCookie(ACCESS_TOKEN);
    config.headers.Authorization = `Bearer ${accessToken}`;

    return config;
  },
  (error) => error,
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const { config, response } = error;

    if (response.status === 401 && config.url !== `${endpoints.TOKEN}/refresh/`) {
      const refreshToken = getClientCookie(REFRESH_TOKEN);

      if (!refreshToken) {
        store.dispatch(actionLogout());

        return Promise.reject(error instanceof Error ? error : new Error(String(error)));
      }

      return (
        axiosInstance
          .post(`${endpoints.TOKEN}/refresh/`, {
            refresh: refreshToken,
          })
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .then((res: Record<string, any>) => {
            axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${res?.access}`;
            config.headers['Authorization'] = `Bearer ${res?.access}`;
            setClientCookie(ACCESS_TOKEN, res?.access);

            return axiosInstance(config);
          })
          .catch(() => {
            store.dispatch(actionLogout());

            return Promise.reject(new Error('Token refresh failed'));
          })
      );
    }

    return Promise.reject(error instanceof Error ? error : new Error(String(error)));
  },
);

export { axiosInstance };

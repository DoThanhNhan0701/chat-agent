const getEndPoint = <T extends Record<string, string>>(baseURL: string, subEndpoint: T) => {
  for (const key in subEndpoint) {
    subEndpoint[key] = `/${baseURL}/${subEndpoint[key]}/` as T[Extract<keyof T, string>];
  }

  return subEndpoint;
};

export const endpoints = getEndPoint('api', {
  TOKEN: 'token',
  LOGOUT: 'logout',
  USER_MANAGER: 'user_manager',
  PERMISSION: 'permission',
  ROLE: 'role',
  DETAIL_USER: 'detail_user',
  INFOR_USER: 'infor_user',
  USER_RTALK: 'user_rtalk',
  ROOM: 'room_chat',
  DETAIL_ROOM: 'detail_room_chat',
  USER_CONNECTION: 'user_connection',
  USER_MEDIA: 'user_media',
  DETAIL_USER_MEDIA: 'detail_user_media',
});

export interface IUser {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: 'user' | 'admin' | string;
  status: 'active' | 'inactive' | string;
  createdAt: string;
}

import { useEffect, useState } from 'react';
import { createUser } from '../api/user';
import type { AppDispatch, RootState } from '@/redux';
import { useDispatch, useSelector } from 'react-redux';
import { actionSetUser } from '@/redux/slices/auth';

interface User {
  id: number;
  username: string;
  created_at: string;
}

export function useInitUserAgent() {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);

  const [data, setData] = useState<User>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchMessages = async (username: string) => {
      setLoading(true);
      try {
        const data = await createUser(username);
        setData(data);

        if (data?.id && user) {
          dispatch(
            actionSetUser({
              ...user,
              user_chat_id: data.id,
            }),
          );
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchMessages(user.username);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.username]);

  return { data, loading, error };
}

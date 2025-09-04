import { useEffect, useState } from 'react';
import { getChatHistory } from '../api/chat';

export interface ChatHistory {
  id: number;
  user_id: number;
  title: string;
  created_at: string;
}

export function useChatHistory(user_id: number, disable: boolean) {
  const [data, setData] = useState<ChatHistory[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      try {
        const data = await getChatHistory(user_id);
        setData(data);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (user_id && disable) fetchMessages();
  }, [user_id, disable]);

  return { data, loading, error };
}

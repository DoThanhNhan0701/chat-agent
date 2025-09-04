import { useEffect, useState } from 'react';
import { getMessageHistory } from '../api/message';
import type { MENU_CHAT } from '../..';

export interface MessageHistory {
  id: number;
  chat_id: number | null;
  sender: 'bot' | 'user';
  text: string;
  created_at: string;
}

export function useMessageHistory(chat_id: number | null, disable: boolean, menuChat: MENU_CHAT) {
  const [data, setData] = useState<MessageHistory[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      try {
        const data = await getMessageHistory(chat_id);
        setData(data);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (menuChat === 'VIEW_RECENT_MESSAGE' && chat_id && disable) fetchMessages();
  }, [chat_id, disable, menuChat]);

  return { data, loading, error };
}

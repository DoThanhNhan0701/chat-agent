import { ENDPOINT_CHAT_HISTORY_PROD } from '@/config/constants';

export async function getChatHistory(user_id: number) {
  try {
    const res = await fetch(`${ENDPOINT_CHAT_HISTORY_PROD}?user_id=${user_id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) {
      throw new Error(`Fetch failed with status ${res.status}`);
    }

    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Error get chat', err);
    throw err;
  }
}

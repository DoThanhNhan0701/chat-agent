import { ENDPOINT_MESSAGE_HISTORY_PROD } from '@/config/constants';

export async function getMessageHistory(chatId: number | null) {
  try {
    const res = await fetch(`${ENDPOINT_MESSAGE_HISTORY_PROD}?chat_id=${chatId}`, {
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

import { ENDPOINT_INIT_USER_PROD } from '@/config/constants';

export async function createUser(username: string) {
  try {
    const res = await fetch(`${ENDPOINT_INIT_USER_PROD}?username=${username}`, {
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

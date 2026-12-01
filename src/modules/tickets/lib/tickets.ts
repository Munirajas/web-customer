import { serverClient } from '@/lib/graphql-client';
import { GET_TICKETS } from '../graphql/queries';

export async function getTickets() {
  try {
    const data = await serverClient().request(GET_TICKETS);
    if (data) {
      return data.getTickets.data;
    }
    return [];
  } catch (error) {
    console.error('[tickets] failed:', error);
    return null;
  }
}

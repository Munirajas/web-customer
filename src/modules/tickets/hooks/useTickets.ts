'use client';

import { queryKeys } from '@/hooks/queryKeys';
import { useAuthQuery } from '@/modules/auth/hooks/useAuthQuery';
import { GET_TICKETS } from '@/modules/tickets/graphql/queries';

export interface TicketRow {
  id: string;
  ticketType: string;
  day: number;
  month: string;
  year: number;
  order: string;
  peopleCount: string;
}

//Get Tickets
export function useTickets(status?: string) {
  return useAuthQuery<TicketRow[]>(
    [...queryKeys.tickets.list, status ?? 'all'],
    GET_TICKETS,
  );
}

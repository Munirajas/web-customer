//import { getTickets } from '../lib/tickets';
import TicketCard, { type TicketCardProps } from './TicketCard';

export default async function TicketsBar({
  children,
}: {
  children: React.ReactNode;
}) {
  const tickets = [
    {
      id: '1',
      ticketType: 'General Admission',
      day: '02',
      month: 'AUG',
      year: 2026,
      order: '64535345345',
      peopleCount: '2 Adults, 3 Youth',
    },
    {
      id: '2',
      ticketType: 'VIP Tour',
      day: '30',
      month: 'AUG',
      year: 2026,
      order: '01427864',
      peopleCount: '2 Adults',
    },
  ]; //await getTickets();

  return (
    <div className="self-stretch p-4 inline-flex flex-col justify-start items-center gap-4 hidden md:flex">
      <div className="self-stretch justify-end text-text-primary text-sm font-semibold font-['Mulish']">
        You have tickets for an upcoming visit!
      </div>
      {children}
      <div className="self-stretch flex flex-col justify-center items-center gap-4">
        {tickets?.map((ticket: TicketCardProps) => (
          <TicketCard ticket={ticket} key={ticket.id} />
        ))}
      </div>
    </div>
  );
}

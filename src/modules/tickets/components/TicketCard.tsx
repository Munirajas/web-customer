'use client';
import { PrintIcon } from '@hlt/react-component-library';
import Image from 'next/image';

export interface TicketCardProps {
  id: string;
  ticketType: string;
  day: string;
  month: string;
  year: number;
  order: string;
  peopleCount: string;
}

export default function TicketCard({ ticket }: { ticket: TicketCardProps }) {
  return (
    <>
      <div className="relative flex flex-col justify-center items-center gap-2 text-white">
        <div className="w-80 h-44 bg-zinc-300 rounded-xl border border-gray-400 shadow-xl" />
        <Image
          data-testid="modules-tickets-components-ticketcard--image--i1"
          loading="eager"
          width={330}
          height={177}
          alt="Placeholder"
          className="w-80 h-44 blur-[2.50px] absolute rounded-xl"
          src="/images/museum.png"
        />

        <div className="w-full h-8 left-[11px] top-[103.89px] absolute justify-end text-darkbg-text text-xl font-semibold font-['Mulish']">
          {ticket.ticketType}
        </div>
        <div className="w-full h-14 left-[210px] top-[20.61px] absolute justify-start text-darkbg-text text-5xl font-normal font-['Josefin_Sans'] leading-10">
          {ticket.day}
        </div>
        <div className="w-full h-8 left-[269px] top-[17.89px] absolute justify-start text-darkbg-text text-xl font-normal font-['Josefin_Sans'] leading-6">
          {ticket.month}
        </div>
        <div className="w-full h-8 left-[269px] top-[44.89px] absolute justify-start text-darkbg-text text-xl font-normal font-['Josefin_Sans'] leading-6">
          {ticket.year}
        </div>
        <div className="w-full h-6 left-[11px] top-[17.89px] absolute justify-start text-darkbg-text text-sm font-semibold font-['Mulish']">
          Order:
        </div>
        <div className="w-full h-6 left-[60px] top-[17.89px] absolute justify-start text-darkbg-text text-sm font-semibold font-['Mulish']">
          {ticket.order}
        </div>
        <div className="w-full h-6 left-[11px] top-[136.89px] absolute justify-start text-darkbg-text text-base font-normal font-['SF_Pro_Display']">
          {ticket.peopleCount}
        </div>
      </div>
      <div className="w-80 flex flex-col justify-start items-start overflow-hidden">
        <div
          data-hierarchy="Primary"
          data-icon-left="true"
          data-icon-right="true"
          data-size="Small"
          data-state="Default"
          className="self-stretch h-10 flex flex-col justify-center items-center gap-2.5"
        >
          <div
            data-base="Default"
            data-icon-left="true"
            data-icon-right="false"
            className="self-stretch h-10 px-4 bg-cta-accent rounded-lg flex flex-col justify-center items-center gap-2.5"
          >
            <div className="self-stretch flex-1 px-0.5 py-2 inline-flex justify-center items-center gap-1 text-text-tertiary">
              <div className="p-2.5 flex justify-start items-center gap-2.5">
                <div
                  data-icon="Print"
                  className="w-6 h-6 relative overflow-hidden"
                >
                  <div className="w-6 h-6 left-0 top-0 absolute" />
                  <div data-svg-wrapper>
                    <PrintIcon data-testid="modules-tickets-components-ticketcard--printicon--i1" />
                  </div>
                </div>
              </div>
              <div className="p-2.5 flex justify-center items-center gap-2.5">
                <div className="justify-center text-sm font-semibold font-['Mulish'] uppercase tracking-widest">
                  Print my Tickets
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

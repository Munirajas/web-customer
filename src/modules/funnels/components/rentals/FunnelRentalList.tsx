'use client';

import { Card } from '@hlt/react-component-library';
import Link from 'next/link';
import type { CustomerSalesFunnelSummary } from '@/types/funnels';

type FunnelListProps = {
  funnels: CustomerSalesFunnelSummary[];
};

export default function FunnelRentalList({ funnels }: FunnelListProps) {
  if (funnels.length === 0) {
    return (
      <p className="text-text-secondary text-lg">
        No rentals available right now.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full min-w-0 max-w-7xl mx-auto px-4 md:px-4 py-8">
      {funnels.map((funnel) => {
        const slug = funnel.urlSlug?.trim();
        const href = slug ? `/rentals/${encodeURIComponent(slug)}` : null;

        return (
          <Card
            data-testid="modules-funnels-components-funnellist--card--i1"
            key={funnel.salesFunnelId}
            bgVariant="secondary"
            variant="elevated"
            className="text-text-secondary border border-gray rounded-xs w-full min-w-0"
          >
            <p className="text-md mb-4 break-words">
              {funnel.salesFunnelName ?? 'Untitled funnel'}
            </p>
            {slug ? (
              <p className="text-sm mb-4 text-gray-400">{slug}</p>
            ) : (
              <p className="text-sm mb-4 text-gray-400">No URL slug</p>
            )}
            {href ? (
              <Link
                data-testid="modules-funnels-components-funnellist--link--i1"
                href={href}
                className="uppercase inline-flex w-full sm:w-auto items-center justify-center bg-cta-accent text-white text-md py-3 sm:py-4 px-6 rounded-lg hover:bg-cta-accent-hover"
              >
                Request Event Space
              </Link>
            ) : (
              <span className="uppercase inline-flex w-full sm:w-auto items-center justify-center bg-cta-accent-disabled text-white text-md py-3 sm:py-4 px-6 rounded-lg opacity-50">
                Request Event Space
              </span>
            )}
          </Card>
        );
      })}
    </div>
  );
}

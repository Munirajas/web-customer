import Image from 'next/image';
import { notFound } from 'next/navigation';
import FunnelRentalSteps from '@/modules/funnels/components/rentals/FunnelRentalSteps';
import { getCustomerFunnelBySlug } from '@/modules/funnels/lib/funnels';
import { getMainLocationTimezone } from '@/modules/funnels/lib/locationHours';

export default async function RentalsFunnelPage({
  params,
}: {
  params: Promise<{ rentals: string }>;
}) {
  const { rentals } = await params;
  const slug = decodeURIComponent(rentals);
  const [funnel, locationTimezone] = await Promise.all([
    getCustomerFunnelBySlug(slug, {
      isInquiryFunnel: true,
    }),
    getMainLocationTimezone(),
  ]);

  if (!funnel) {
    notFound();
  }

  const amenities = funnel.amenities ?? [];

  return (
    <div className="flex flex-col gap-6 w-full min-w-0 py-6 sm:py-12 max-w-7xl mx-auto">
      <h1 className="text-text-primary text-3xl sm:text-4xl lg:text-5xl font-semibold font-['Calluna'] break-words">
        {funnel.salesFunnelName ?? 'Rental inquiry'}
      </h1>
      <div className="flex flex-col lg:flex-row lg:items-start gap-6 min-w-0">
        <div
          data-testid="app-rentals-page--div--funnel-general-info"
          id="Funnel General Info"
          className="w-full lg:w-1/2 min-w-0"
        >
          <Image
            data-testid="app-rentals-page--image--i1"
            alt={funnel.salesFunnelName ?? 'Funnel image'}
            className="bg-white w-full h-auto"
            loading="eager"
            width={600}
            height={600}
            sizes="(max-width: 1024px) 100vw, 50vw"
            src="/images/rentals.jpg"
          />
        </div>
        <div className="w-full lg:w-1/2 min-w-0">
          <FunnelRentalSteps
            amenities={amenities}
            locationTimezone={locationTimezone}
          />
        </div>
      </div>
    </div>
  );
}

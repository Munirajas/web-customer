import Image from 'next/image';
import { notFound } from 'next/navigation';
import FunnelSteps from '@/modules/funnels/components/FunnelSteps';
import { getCustomerFunnelBySlug } from '@/modules/funnels/lib/funnels';

export default async function SalesFunnelPage({
  params,
}: {
  params: Promise<{ sales: string }>;
}) {
  const { sales } = await params;
  const slug = decodeURIComponent(sales);
  const funnel = await getCustomerFunnelBySlug(slug, {
    isInquiryFunnel: false,
  });

  if (!funnel) {
    notFound();
  }

  const amenities = funnel.amenities ?? [];
  const dateRequired = Boolean(funnel.details?.isDateRequired);

  return (
    <div className="flex flex-col gap-6 w-full min-w-0 py-6 sm:py-12">
      <h1 className="text-text-primary text-3xl sm:text-4xl lg:text-5xl font-semibold font-['Calluna'] break-words">
        {funnel.salesFunnelName ?? 'Sales funnel'}
      </h1>
      <div className="flex flex-col lg:flex-row lg:items-start gap-6 min-w-0">
        <div
          data-testid="app-sales-sales-page--div--funnel-general-info"
          id="Funnel General Info"
          className="w-full lg:w-1/2 min-w-0"
        >
          <Image
            data-testid="app-sales-sales-page--image--i1"
            alt={funnel.salesFunnelName ?? 'Funnel image'}
            className="bg-white w-full h-auto"
            loading="eager"
            width={600}
            height={600}
            sizes="(max-width: 1024px) 100vw, 50vw"
            src="/images/ga.png"
          />
        </div>
        <div className="w-full lg:w-1/2 min-w-0">
          <FunnelSteps dateRequired={dateRequired} amenities={amenities} />
        </div>
      </div>
    </div>
  );
}

import Image from 'next/image';
import FunnelList from '@/modules/funnels/components/FunnelList';
import { getCustomerSalesFunnels } from '@/modules/funnels/lib/funnels';

export default async function HomePage() {
  const funnels = await getCustomerSalesFunnels();

  return (
    <div
      data-testid="app-home-page--h1--i1"
      className="mx-auto max-w-7xl content-center px-8 py-12 inline-flex flex-col justify-start items-start gap-12 "
    >
      <div className="justify-start text-5xl font-semibold font-['Calluna']">
        Visit the Museum of the Bible
      </div>
      <Image
        data-testid="app-home-page--image--i1"
        width={1136}
        height={407}
        alt="Placeholder Image"
        className="self-stretch h-96 bg-white"
        src="/images/landing.png"
        loading="eager"
        sizes="100vw"
        unoptimized
        style={{ width: '100%', height: 'auto' }}
      />

      <FunnelList funnels={funnels} />
    </div>
  );
}

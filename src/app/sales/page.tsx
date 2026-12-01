import FunnelList from '@/modules/funnels/components/FunnelList';
import { getCustomerSalesFunnels } from '@/modules/funnels/lib/funnels';

export default async function SalesPage() {
  const funnels = await getCustomerSalesFunnels();

  return (
    <div
      data-testid="app-home-page--h1--i1"
      className="w-full min-w-0 py-8 sm:py-12"
    >
      <FunnelList funnels={funnels} />
    </div>
  );
}

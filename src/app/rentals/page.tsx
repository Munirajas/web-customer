import FunnelRentalList from '@/modules/funnels/components/rentals/FunnelRentalList';
import { getCustomerInquiryFunnels } from '@/modules/funnels/lib/funnels';
import RentalsHeader from './header';

export default async function RentalsPage() {
  const funnels = await getCustomerInquiryFunnels();
  return (
    <div data-testid="app-home-page--h1--i1" className="w-full min-w-0">
      <RentalsHeader />
      <FunnelRentalList funnels={funnels} />
    </div>
  );
}

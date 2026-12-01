'use client';
import { BrandIcon, CTA } from '@hlt/react-component-library';
import SocialIcons from '@/components/socialIcons/socialIcons';
import type { LocationHoursInfo } from '@/modules/funnels/lib/locationHours';
import HoursOfOperation from './HoursOfOperation';

type FooterProps = {
  hours?: LocationHoursInfo | null;
};

export default function Footer({ hours = null }: FooterProps) {
  return (
    <div className="bg-surface-secondary text-text-secondary text-sm">
      <div className="flex flex-col md:flex-row min-h-40 p-6 md:p-8 mx-auto max-w-7xl gap-8 md:gap-0 min-w-0">
        {/* Left column */}
        <div
          data-testid="components-layout-footer--div--left"
          id="left"
          className="w-full md:w-1/3 md:border-r border-gray-600 min-w-0"
        >
          <div className="flex flex-wrap border-b border-gray-600 justify-between place-content-center min-w-0">
            <div className="p-4">
              <BrandIcon data-testid="components-layout-footer--brandicon--i1" />
            </div>
            <div className="p-4">
              <div className="uppercase">
                400 4th st. sw <br /> Washington, DC 20024
              </div>
              <div className="uppercase">customerservice@mbible.org</div>
              <div>(866) 430-MOTB</div>
            </div>
          </div>
          <div className="p-4 border-b border-gray-600">
            <p>
              Inviting all the people to engage with the transformative power of
              the Bible.
            </p>
          </div>
          <div className="p-4 uppercase">
            <p className="text-md p-2 font-bold">Stay Connected</p>
            <div className="flex flex-wrap justify-center items-center gap-3">
              <SocialIcons />
              <CTA
                data-testid="components-layout-footer--cta--i1"
                variant="primary"
                size="xs"
              >
                Subscribe
              </CTA>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div
          data-testid="components-layout-footer--div--right"
          id="right"
          className="w-full md:w-2/3 md:pl-16"
        >
          <div className="border-b border-gray-100 uppercase text-sm overflow-x-auto">
            <ul
              data-testid="components-layout-footer--ul--i1"
              className="list-none flex flex-wrap gap-y-2 divide-x divide-gray-600 pb-4"
            >
              <li
                data-testid="components-layout-footer--li--i1"
                className="px-2"
              >
                Buy Tickets
              </li>
              <li
                data-testid="components-layout-footer--li--i2"
                className="px-2"
              >
                Museum & Store Hours
              </li>
              <li
                data-testid="components-layout-footer--li--i3"
                className="px-2"
              >
                Directions
              </li>
              <li
                data-testid="components-layout-footer--li--i4"
                className="px-2"
              >
                Parking
              </li>
              <li
                data-testid="components-layout-footer--li--i5"
                className="px-2"
              >
                Museum Map
              </li>
              <li
                data-testid="components-layout-footer--li--i6"
                className="px-2"
              >
                Accessibility
              </li>
            </ul>
          </div>
          <div className="py-4 border-b border-gray-100">
            <HoursOfOperation info={hours} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 pt-4 gap-8">
            <div>
              <h1
                data-testid="components-layout-footer--h1--i1"
                className="text-md uppercase pb-4"
              >
                Visit
              </h1>
              <ul
                data-testid="components-layout-footer--ul--i2"
                className="capitalize text-sm leading-8"
              >
                <li data-testid="components-layout-footer--li--i7">
                  Plan your visit
                </li>
                <li data-testid="components-layout-footer--li--i8">
                  Current exhibits
                </li>
                <li data-testid="components-layout-footer--li--i9">
                  Museum Tours
                </li>
                <li data-testid="components-layout-footer--li--i10">Dining</li>
                <li data-testid="components-layout-footer--li--i11">Groups</li>
                <li data-testid="components-layout-footer--li--i12">FAQs</li>
              </ul>
            </div>
            <div>
              <h1
                data-testid="components-layout-footer--h1--i2"
                className="text-md uppercase pb-4"
              >
                Discover
              </h1>
              <ul
                data-testid="components-layout-footer--ul--i3"
                className="capitalize text-sm leading-8"
              >
                <li data-testid="components-layout-footer--li--i13">
                  Explore the museum
                </li>
                <li data-testid="components-layout-footer--li--i14">
                  Past exhibits
                </li>
                <li data-testid="components-layout-footer--li--i15">
                  Past speaker series
                </li>
              </ul>
            </div>
            <div>
              <h1
                data-testid="components-layout-footer--h1--i3"
                className="text-md uppercase pb-4"
              >
                Support
              </h1>
              <ul
                data-testid="components-layout-footer--ul--i4"
                className="capitalize text-sm leading-8"
              >
                <li data-testid="components-layout-footer--li--i16">Give</li>
                <li data-testid="components-layout-footer--li--i17">
                  Become a member
                </li>
                <li data-testid="components-layout-footer--li--i18">
                  Museum Tours
                </li>
                <li data-testid="components-layout-footer--li--i19">Dining</li>
                <li data-testid="components-layout-footer--li--i20">Groups</li>
                <li data-testid="components-layout-footer--li--i21">FAQs</li>
              </ul>
            </div>
            <div>
              <h1
                data-testid="components-layout-footer--h1--i4"
                className="text-md uppercase pb-4"
              >
                About us
              </h1>
              <ul
                data-testid="components-layout-footer--ul--i5"
                className="capitalize text-sm leading-8"
              >
                <li data-testid="components-layout-footer--li--i22">
                  Plan your visit
                </li>
                <li data-testid="components-layout-footer--li--i23">
                  Current exhibits
                </li>
                <li data-testid="components-layout-footer--li--i24">
                  Museum Tours
                </li>
                <li data-testid="components-layout-footer--li--i25">Dining</li>
                <li data-testid="components-layout-footer--li--i26">Groups</li>
                <li data-testid="components-layout-footer--li--i27">FAQs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-surface-primary text-text-primary p-4 text-center">
        Bottom Footer
      </div>
    </div>
  );
}

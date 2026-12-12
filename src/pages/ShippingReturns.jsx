import { Truck, Package, RotateCcw } from 'lucide-react'

import PolicyLayout from '../components/PolicyLayout'
import Accordion from '../components/Accordion'

import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_CHARGE,
} from '../utils/cartCalculations'

import formatCurrency from '../utils/formatCurrency'

export default function ShippingReturns() {
  return (
    <PolicyLayout
      title="Shipping & returns."
      description="Everything you need to know about our illustrative delivery and returns experience."
    >

      <div className="grid gap-4 sm:grid-cols-3">

        {[
          {
            icon: Truck,
            title: 'Standard shipping',
            value: formatCurrency(SHIPPING_CHARGE),
          },
          {
            icon: Package,
            title: 'Free shipping from',
            value: formatCurrency(
              FREE_SHIPPING_THRESHOLD
            ),
          },
          {
            icon: RotateCcw,
            title: 'Demo delivery',
            value: '3–7 days',
          },
        ].map(({ icon: Icon, title, value }) => (

          <div
            key={title}
            className="rounded-2xl bg-[#ded2f7] p-5"
          >

            <Icon size={26} />

            <p className="mt-4 text-xs">
              {title}
            </p>

            <p className="mt-2 text-xl font-bold">
              {value}
            </p>

          </div>

        ))}

      </div>

      <section>

        <h2 className="mb-4 text-3xl font-bold">
          Shipping information
        </h2>

        <Accordion title="Shipping charges" defaultOpen>

          Standard demo shipping costs{' '}
          {formatCurrency(SHIPPING_CHARGE)}.
          Orders with a subtotal of{' '}
          {formatCurrency(FREE_SHIPPING_THRESHOLD)}
          {' '}or more receive free shipping.

        </Accordion>

        <Accordion title="Delivery locations">

          The checkout is designed around Indian
          addresses and six-digit PIN codes.
          Address serviceability is not verified.

        </Accordion>

        <Accordion title="Delivery estimates">

          The sample delivery estimate is 3–7 days.
          Order confirmation displays an illustrative
          delivery date five days after order placement.

        </Accordion>

        <Accordion title="Order tracking">

          View your saved demo order in My Orders.
          Live courier tracking is not available.

        </Accordion>

      </section>

      <section>

        <h2 className="mb-4 text-3xl font-bold">
          Returns and exchanges
        </h2>

        <Accordion title="Can I return an item?">

          No physical products are sold through this
          demonstration website, so actual returns
          cannot be requested.

        </Accordion>

        <Accordion title="Can I exchange a size?">

          You can change your selected product size
          before placing a demonstration order.
          Completed demo orders do not support exchanges.

        </Accordion>

        <Accordion title="Are refunds available?">

          No payments are collected, so no monetary
          refunds are applicable.

        </Accordion>

      </section>

    </PolicyLayout>
  )
}
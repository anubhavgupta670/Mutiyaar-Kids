import { Link } from 'react-router-dom'
import { ShoppingBag, LockKeyhole } from 'lucide-react'

import useShopping from '../hooks/useShopping'
import formatCurrency from '../utils/formatCurrency'

export default function CheckoutSummary() {
  const {
    cart,
    cartCount,
    totals,
    couponCode,
  } = useShopping()

  return (
    <aside className="rounded-[28px] bg-[#ded2f7] p-6 lg:sticky lg:top-36">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-2xl font-bold">
          Order summary
        </h2>

        <ShoppingBag size={23} />

      </div>

      <p className="mb-5 text-sm text-black/60">
        {cartCount} items in your order
      </p>

      <div className="max-h-[400px] overflow-y-auto">

        {cart.map(item => (

          <article
            key={item.cartId}
            className="flex gap-4 border-b border-black/10 py-4"
          >

            <div
              className="relative flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl"
              style={{
                backgroundColor: item.background,
              }}
            >

              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="text-5xl"
                >
                  {item.symbol}
                </span>
              )}

              <span className="absolute right-1 top-1 rounded-full bg-[#25231f] px-2 py-1 text-[10px] text-white">
                {item.quantity}
              </span>

            </div>

            <div className="min-w-0 flex-1">

              <Link
                to={`/product/${item.slug}`}
                className="font-bold hover:text-[#c94734]"
              >
                {item.name}
              </Link>

              <p className="mt-2 text-xs text-black/60">
                Size: {item.size}
              </p>

              <p className="mt-1 text-xs text-black/60">
                {item.colour}
              </p>

              <p className="mt-2 text-sm font-bold">
                {formatCurrency(
                  item.price * item.quantity
                )}
              </p>

            </div>

          </article>

        ))}

      </div>

      {couponCode && (
        <div className="my-5 rounded-xl bg-[#dce8c8] p-3 text-sm font-semibold">
          Coupon: {couponCode}
        </div>
      )}

      <div className="mt-6 space-y-4 text-sm">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>
            {formatCurrency(totals.subtotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Discount</span>
          <span className="text-green-800">
            −{formatCurrency(totals.discount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span>
            {totals.shipping === 0
              ? 'Free'
              : formatCurrency(totals.shipping)}
          </span>
        </div>

      </div>

      <div className="mt-6 flex items-center justify-between border-t border-black/15 pt-6">

        <span className="font-bold">
          Total
        </span>

        <span className="text-3xl font-bold">
          {formatCurrency(totals.total)}
        </span>

      </div>

      <Link
        to="/cart"
        className="mt-5 block text-center text-sm font-semibold underline"
      >
        Edit shopping bag
      </Link>

      <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-white/60 p-4">

        <LockKeyhole size={16} />

        <p className="text-xs">
          Demonstration checkout
        </p>

      </div>

    </aside>
  )
}
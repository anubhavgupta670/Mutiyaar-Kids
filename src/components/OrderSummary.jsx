import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Tag, Truck, X } from 'lucide-react'

import useShopping from '../hooks/useShopping'
import formatCurrency from '../utils/formatCurrency'

export default function OrderSummary({
  onCheckout,
}) {
  const [couponInput, setCouponInput] = useState('')

  const {
    cart,
    totals,
    couponCode,
    applyCoupon,
    removeCoupon,
  } = useShopping()

  function handleCoupon(event) {
    event.preventDefault()

    if (applyCoupon(couponInput)) {
      setCouponInput('')
    }
  }

  return (
    <section className="rounded-[24px] bg-[#ded2f7] p-5 md:p-7">

      <h2 className="mb-6 text-2xl font-bold">
        Order summary
      </h2>

      {/* FREE SHIPPING PROGRESS */}

      <div className="mb-6 rounded-2xl bg-white/60 p-4">

        <div className="mb-3 flex items-center gap-2">

          <Truck size={19} />

          <p className="text-xs font-semibold">

            {totals.shipping === 0 && cart.length
              ? 'Free shipping unlocked!'
              : `Add ${formatCurrency(
                  totals.remainingForFreeShipping
                )} more for free shipping.`}

          </p>

        </div>

        <div className="h-2 overflow-hidden rounded-full bg-black/10">

          <div
            className="h-full rounded-full bg-[#52733b] transition-all duration-300"
            style={{
              width: `${
                totals.shipping === 0 && cart.length
                  ? 100
                  : totals.shippingProgress
              }%`,
            }}
          />

        </div>

      </div>

      {/* COUPON INPUT */}

      <form
        onSubmit={handleCoupon}
        className="mb-6"
      >

        <label
          htmlFor="coupon-code"
          className="mb-3 flex items-center gap-2 text-sm font-bold"
        >
          <Tag size={16} />
          Have a coupon?
        </label>

        <div className="flex gap-2">

          <input
            id="coupon-code"
            value={couponInput}
            onChange={event =>
              setCouponInput(
                event.target.value.toUpperCase()
              )
            }
            placeholder="Enter code"
            className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3 text-sm"
            required
          />

          <button
            type="submit"
            className="rounded-xl bg-[#25231f] px-4 text-sm font-semibold text-white"
          >
            Apply
          </button>

        </div>

        <p className="mt-3 text-xs text-black/60">
          Try WELCOME10, MUTIYAAR15 or FREESHIP.
        </p>

      </form>

      {couponCode && (
        <div className="mb-5 flex items-center justify-between rounded-xl bg-[#dce8c8] p-3">

          <p className="text-sm font-bold">
            {couponCode} applied
          </p>

          <button
            type="button"
            onClick={removeCoupon}
            aria-label="Remove coupon"
          >
            <X size={18} />
          </button>

        </div>
      )}

      {/* PRICE BREAKDOWN */}

      <div className="space-y-4 text-sm">

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>
            {formatCurrency(totals.subtotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Discount</span>
          <span className="font-semibold text-green-800">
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

      <div className="my-6 flex items-center justify-between border-t border-black/15 pt-5">

        <span className="font-bold">
          Total
        </span>

        <span className="text-2xl font-bold">
          {formatCurrency(totals.total)}
        </span>

      </div>

      {cart.length > 0 && (
        <Link
          to="/checkout"
          onClick={onCheckout}
          className="btn-dark w-full"
        >
          Proceed to checkout
          <ArrowRight size={18} />
        </Link>
      )}

      <p className="mt-4 text-center text-xs text-black/60">
        Demo store — no real payments are processed.
      </p>

    </section>
  )
}
import { Link, useParams } from 'react-router-dom'

import {
  CheckCircle2,
  Package,
  Truck,
  ArrowRight,
  ShoppingBag,
  Copy,
} from 'lucide-react'

import toast from 'react-hot-toast'

import {
  getOrderById,
  formatOrderDate,
} from '../utils/orderStorage'

import formatCurrency from '../utils/formatCurrency'

export default function OrderSuccess() {
  const { orderId } = useParams()

  const order = getOrderById(orderId)

  async function copyOrderId() {
    try {
      await navigator.clipboard.writeText(order.id)

      toast.success('Order ID copied!')

    } catch {
      toast.error('Unable to copy the order ID.')
    }
  }

  if (!order) {
    return (
      <main className="container-custom flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">

        <Package
          size={80}
          strokeWidth={1}
        />

        <h1 className="my-6 text-5xl font-bold">
          Order not found.
        </h1>

        <p className="mb-8 text-black/60">
          This order may not be saved on this device.
        </p>

        <Link to="/orders" className="btn-dark">
          View order history
        </Link>

      </main>
    )
  }

  return (
    <main className="container-custom section-padding">

      {/* SUCCESS HERO */}

      <section className="rounded-[32px] bg-[#dce8c8] px-6 py-16 text-center md:py-24">

        <div className="animate-slide-up">

          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white">

            <CheckCircle2
              size={60}
              strokeWidth={1.5}
              className="text-green-700"
            />

          </div>

          <p className="eyebrow">
            Order confirmed
          </p>

          <h1 className="my-6 text-5xl font-bold md:text-8xl">
            Yay! Little things
            <br />
            <em className="text-[#c94734]">
              are on the way.
            </em>
          </h1>

          <p className="mx-auto max-w-lg leading-8">
            Thank you for exploring Mutiyaar Kids.
            Your demonstration order has been
            successfully recorded.
          </p>

          <div className="mx-auto mt-8 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3">

            <span className="text-sm font-bold">
              {order.id}
            </span>

            <button
              type="button"
              onClick={copyOrderId}
              aria-label="Copy order ID"
            >
              <Copy size={17} />
            </button>

          </div>

        </div>

      </section>

      {/* ORDER INFORMATION */}

      <section className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">

        <div className="rounded-2xl bg-[#ffda65] p-6">

          <Package size={28} />

          <p className="mt-4 text-sm">
            Order date
          </p>

          <p className="mt-2 text-lg font-bold">
            {formatOrderDate(order.createdAt)}
          </p>

        </div>

        <div className="rounded-2xl bg-[#ded2f7] p-6">

          <Truck size={28} />

          <p className="mt-4 text-sm">
            Illustrative delivery date
          </p>

          <p className="mt-2 text-lg font-bold">
            {formatOrderDate(
              order.estimatedDelivery
            )}
          </p>

        </div>

        <div className="rounded-2xl bg-[#ffb5a7] p-6">

          <ShoppingBag size={28} />

          <p className="mt-4 text-sm">
            Order total
          </p>

          <p className="mt-2 text-2xl font-bold">
            {formatCurrency(order.totals.total)}
          </p>

        </div>

      </section>

      {/* ORDER ITEMS */}

      <section className="mx-auto mt-12 max-w-5xl rounded-[28px] border border-black/10 p-6 md:p-10">

        <h2 className="mb-6 text-3xl font-bold">
          Your little favourites.
        </h2>

        {order.items.map(item => (

          <article
            key={item.cartId}
            className="flex items-center gap-4 border-b border-black/10 py-5"
          >

            <div
              className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl"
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
                <span className="text-5xl">
                  {item.symbol}
                </span>
              )}

            </div>

            <div className="min-w-0 flex-1">

              <Link
                to={`/product/${item.slug}`}
                className="font-bold"
              >
                {item.name}
              </Link>

              <p className="mt-2 text-xs text-black/60">
                Size: {item.size}
              </p>

              <p className="mt-1 text-xs text-black/60">
                Quantity: {item.quantity}
              </p>

            </div>

            <span className="text-sm font-bold">
              {formatCurrency(
                item.price * item.quantity
              )}
            </span>

          </article>

        ))}

        <div className="ml-auto mt-8 max-w-sm space-y-4 text-sm">

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>
              {formatCurrency(order.totals.subtotal)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Discount</span>
            <span>
              −{formatCurrency(order.totals.discount)}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>
            <span>
              {order.totals.shipping === 0
                ? 'Free'
                : formatCurrency(order.totals.shipping)}
            </span>
          </div>

          <div className="flex justify-between border-t border-black/10 pt-5 text-lg font-bold">

            <span>Total</span>

            <span>
              {formatCurrency(order.totals.total)}
            </span>

          </div>

          <p className="text-xs text-black/60">
            {order.paymentStatus}
          </p>

        </div>

      </section>

      <div className="mx-auto mt-10 max-w-5xl rounded-2xl bg-[#ded2f7] p-6 text-center">

        <p className="font-bold">
          Just a little reminder.
        </p>

        <p className="mt-2 text-sm leading-7">
          This is a demo order. No payment was
          collected, no confirmation email was sent
          and no products will be shipped.
        </p>

      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">

        <Link to="/shop" className="btn-dark">
          Continue shopping
          <ArrowRight size={18} />
        </Link>

        <Link to="/orders" className="btn-outline">
          View order history
        </Link>

      </div>

    </main>
  )
}
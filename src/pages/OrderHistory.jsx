import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  Package,
  ArrowRight,
  Trash2,
  ShoppingBag,
} from 'lucide-react'

import toast from 'react-hot-toast'

import {
  getOrders,
  clearOrderHistory,
  formatOrderDate,
} from '../utils/orderStorage'

import formatCurrency from '../utils/formatCurrency'

export default function OrderHistory() {
  const [orders, setOrders] = useState(getOrders)

  function handleClearHistory() {
    const confirmed = window.confirm(
      'Delete all demo orders from this device?'
    )

    if (!confirmed) return

    if (clearOrderHistory()) {
      setOrders([])
      toast.success('Order history cleared.')
    } else {
      toast.error('Unable to clear order history.')
    }
  }

  return (
    <main className="container-custom section-padding">

      <section className="mb-12 rounded-[32px] bg-[#ded2f7] px-6 py-16 text-center">

        <Package
          size={40}
          strokeWidth={1.5}
          className="mx-auto mb-5"
        />

        <p className="eyebrow">
          Your shopping journey
        </p>

        <h1 className="my-5 text-5xl font-bold md:text-7xl">
          Little memories.
        </h1>

        <p className="text-black/60">
          Your previous Mutiyaar Kids demo orders.
        </p>

      </section>

      {orders.length === 0 ? (

        <section className="flex min-h-[350px] flex-col items-center justify-center text-center">

          <ShoppingBag
            size={75}
            strokeWidth={1}
          />

          <h2 className="my-6 text-4xl font-bold">
            No orders yet.
          </h2>

          <p className="mb-8 text-black/60">
            Your first little favourite is waiting.
          </p>

          <Link to="/shop" className="btn-dark">
            Start shopping
          </Link>

        </section>

      ) : (

        <section className="mx-auto max-w-5xl">

          <div className="mb-6 flex items-center justify-between gap-4">

            <p className="font-semibold">
              {orders.length} saved orders
            </p>

            <button
              type="button"
              onClick={handleClearHistory}
              className="flex items-center gap-2 text-xs font-semibold text-red-700"
            >
              <Trash2 size={16} />
              Clear history
            </button>

          </div>

          <div className="space-y-5">

            {orders.map(order => (

              <article
                key={order.id}
                className="rounded-[24px] border border-black/10 p-6 md:p-8"
              >

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div>

                    <p className="text-xs text-black/50">
                      Order ID
                    </p>

                    <h2 className="mt-2 text-xl font-bold">
                      {order.id}
                    </h2>

                    <p className="mt-2 text-xs text-black/60">
                      {formatOrderDate(order.createdAt)}
                    </p>

                  </div>

                  <span className="rounded-full bg-[#dce8c8] px-4 py-2 text-xs font-bold">
                    {order.status}
                  </span>

                </div>

                <div className="my-6 flex flex-wrap gap-3">

                  {order.items.slice(0, 6).map(item => (

                    <div
                      key={item.cartId}
                      title={item.name}
                      className="flex h-20 w-16 items-center justify-center overflow-hidden rounded-xl"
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
                        <span className="text-4xl">
                          {item.symbol}
                        </span>
                      )}

                    </div>

                  ))}

                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 border-t border-black/10 pt-5">

                  <div>

                    <p className="text-xs text-black/50">
                      Order total
                    </p>

                    <p className="mt-1 text-2xl font-bold">
                      {formatCurrency(order.totals.total)}
                    </p>

                  </div>

                  <Link
                    to={`/order-success/${order.id}`}
                    className="btn-outline"
                  >
                    View order
                    <ArrowRight size={17} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

          <p className="mt-8 text-center text-xs text-black/60">
            Order history is stored locally on this
            device. It is not connected to a server.
          </p>

        </section>

      )}

    </main>
  )
}
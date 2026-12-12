import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'

import useShopping from '../hooks/useShopping'
import formatCurrency from '../utils/formatCurrency'

export default function CartItem({ item, onNavigate }) {
  const {
    updateQuantity,
    removeFromCart,
  } = useShopping()

  return (
    <article className="flex gap-4 border-b border-black/10 py-5">

      <Link
        to={`/product/${item.slug}`}
        onClick={onNavigate}
        className="flex aspect-[4/5] w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:w-28"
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

      </Link>

      <div className="min-w-0 flex-1">

        <Link
          to={`/product/${item.slug}`}
          onClick={onNavigate}
        >
          <h3 className="text-lg font-bold hover:text-[#c94734]">
            {item.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs text-black/60">
          Size: {item.size} · {item.colour}
        </p>

        <p className="mt-2 text-sm font-semibold">
          {formatCurrency(item.price)} each
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

          <div className="inline-flex items-center rounded-full border border-black/15">

            <button
              type="button"
              aria-label={`Decrease ${item.name} quantity`}
              disabled={item.quantity <= 1}
              onClick={() =>
                updateQuantity(
                  item.cartId,
                  item.quantity - 1
                )
              }
              className="p-2"
            >
              <Minus size={15} />
            </button>

            <span className="min-w-7 text-center text-sm font-bold">
              {item.quantity}
            </span>

            <button
              type="button"
              aria-label={`Increase ${item.name} quantity`}
              disabled={item.quantity >= 10}
              onClick={() =>
                updateQuantity(
                  item.cartId,
                  item.quantity + 1
                )
              }
              className="p-2"
            >
              <Plus size={15} />
            </button>

          </div>

          <p className="font-bold">
            {formatCurrency(
              item.price * item.quantity
            )}
          </p>

          <button
            type="button"
            aria-label={`Remove ${item.name}`}
            onClick={() =>
              removeFromCart(item.cartId)
            }
            className="text-black/50 hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </div>

    </article>
  )
}
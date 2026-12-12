import { Link } from 'react-router-dom'

import {
  ShoppingBag,
  ArrowLeft,
  Trash2,
} from 'lucide-react'

import useShopping from '../hooks/useShopping'
import CartItem from '../components/CartItem'
import OrderSummary from '../components/OrderSummary'

export default function Cart() {
  const {
    cart,
    cartCount,
    clearCart,
  } = useShopping()

  if (cart.length === 0) {
    return (
      <main className="container-custom flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">

        <ShoppingBag
          size={90}
          strokeWidth={1}
        />

        <p className="eyebrow mt-6">
          Something colourful awaits
        </p>

        <h1 className="my-5 text-5xl font-bold md:text-7xl">
          Your bag is empty.
        </h1>

        <p className="mb-8 text-black/60">
          Let's find some little favourites.
        </p>

        <Link to="/shop" className="btn-dark">
          Start shopping
        </Link>

      </main>
    )
  }

  return (
    <main className="container-custom section-padding">

      <Link
        to="/shop"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeft size={17} />
        Continue shopping
      </Link>

      <p className="eyebrow">
        Your little favourites
      </p>

      <h1 className="my-5 text-5xl font-bold md:text-7xl">
        Shopping bag.
      </h1>

      <p className="mb-10 text-black/60">
        {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
      </p>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">

        <section>

          <div className="flex items-center justify-between border-b border-black/10 pb-4">

            <h2 className="text-xl font-bold">
              Your items
            </h2>

            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm(
                    'Remove all items from your bag?'
                  )
                ) {
                  clearCart()
                }
              }}
              className="flex items-center gap-2 text-xs font-semibold text-red-700"
            >
              <Trash2 size={15} />
              Clear bag
            </button>

          </div>

          {cart.map(item => (
            <CartItem
              key={item.cartId}
              item={item}
            />
          ))}

        </section>

        <OrderSummary />

      </div>

    </main>
  )
}
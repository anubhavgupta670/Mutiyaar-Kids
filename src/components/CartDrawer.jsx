import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, X, ArrowRight } from 'lucide-react'

import useShopping from '../hooks/useShopping'
import formatCurrency from '../utils/formatCurrency'

import CartItem from './CartItem'

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartOpen,
    setCartOpen,
    totals,
  } = useShopping()

  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (cartOpen && dialog && !dialog.open) {
      dialog.showModal()
    }

    if (!cartOpen && dialog?.open) {
      dialog.close()
    }
  }, [cartOpen])

  function closeDrawer() {
    setCartOpen(false)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      onCancel={event => {
        event.preventDefault()
        closeDrawer()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) {
          closeDrawer()
        }
      }}
      className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[480px] bg-[#fff9ef] p-0 text-[#25231f] shadow-2xl backdrop:bg-black/50"
    >

      <div className="flex h-full flex-col">

        {/* DRAWER HEADER */}

        <div className="flex items-center justify-between border-b border-black/10 p-6">

          <div>
            <p className="eyebrow">
              Little favourites
            </p>

            <h2
              id="cart-drawer-title"
              className="mt-2 text-3xl font-bold"
            >
              Your bag ({cartCount})
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={closeDrawer}
            className="rounded-full bg-[#ffda65] p-3"
          >
            <X size={22} />
          </button>

        </div>

        {cart.length === 0 ? (

          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">

            <ShoppingBag
              size={75}
              strokeWidth={1}
            />

            <h3 className="my-5 text-3xl font-bold">
              A little empty.
            </h3>

            <p className="mb-6 text-sm text-black/60">
              Your bag is waiting for some colourful
              little favourites.
            </p>

            <Link
              to="/shop"
              onClick={closeDrawer}
              className="btn-dark"
            >
              Explore the shop
            </Link>

          </div>

        ) : (

          <>

            {/* FREE SHIPPING MESSAGE */}

            <div className="bg-[#dce8c8] px-6 py-4">

              <p className="mb-3 text-xs font-semibold">

                {totals.shipping === 0
                  ? 'Free shipping unlocked!'
                  : `You're ${formatCurrency(
                      totals.remainingForFreeShipping
                    )} away from free shipping.`}

              </p>

              <div className="h-2 overflow-hidden rounded-full bg-black/10">

                <div
                  className="h-full rounded-full bg-[#52733b] transition-all"
                  style={{
                    width: `${
                      totals.shipping === 0
                        ? 100
                        : totals.shippingProgress
                    }%`,
                  }}
                />

              </div>

            </div>

            {/* CART ITEMS */}

            <div className="flex-1 overflow-y-auto px-6">

              {cart.map(item => (
                <CartItem
                  key={item.cartId}
                  item={item}
                  onNavigate={closeDrawer}
                />
              ))}

            </div>

            {/* DRAWER FOOTER */}

            <div className="border-t border-black/10 p-6">

              <div className="mb-3 flex justify-between">

                <span className="font-semibold">
                  Subtotal
                </span>

                <span className="text-xl font-bold">
                  {formatCurrency(totals.subtotal)}
                </span>

              </div>

              <p className="mb-5 text-xs text-black/60">
                Discounts and shipping are shown in
                your shopping bag.
              </p>

              <Link
                to="/cart"
                onClick={closeDrawer}
                className="btn-dark w-full"
              >
                View shopping bag
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="btn-outline mt-3 w-full"
              >
                Checkout
              </Link>

            </div>

          </>

        )}

      </div>

    </dialog>
  )
}
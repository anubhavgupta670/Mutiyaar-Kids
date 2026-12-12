import { useState } from 'react'
import toast from 'react-hot-toast'

import ShoppingContext from './ShoppingContext'
import useLocalStorage from '../hooks/useLocalStorage'

import products from '../data/products'

import {
  calculateCart,
  COUPONS,
  MAX_QUANTITY,
} from '../utils/cartCalculations'

export default function ShoppingProvider({ children }) {
  const [storedCart, setStoredCart] = useLocalStorage(
    'mutiyaar-cart-v1',
    []
  )

  const [storedWishlist, setStoredWishlist] = useLocalStorage(
    'mutiyaar-wishlist-v1',
    []
  )

  const [storedCoupon, setCoupon] = useLocalStorage(
    'mutiyaar-coupon-v1',
    ''
  )

  const [cartOpen, setCartOpen] = useState(false)

  // Validate and rebuild cart from catalogue.

  const cart = (
    Array.isArray(storedCart) ? storedCart : []
  ).flatMap(item => {
    const product = products.find(
      entry => entry.id === item?.productId
    )

    if (
      !product ||
      !product.sizes.includes(item.size) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    ) {
      return []
    }

    return [{
      ...product,
      productId: product.id,
      cartId: `${product.id}-${item.size}`,
      size: item.size,
      quantity: Math.min(
        MAX_QUANTITY,
        item.quantity
      ),
    }]
  })

  const wishlistIds = Array.isArray(storedWishlist)
    ? [...new Set(storedWishlist)]
    : []

  const wishlist = wishlistIds
    .map(id => products.find(product => product.id === id))
    .filter(Boolean)

  const couponCode =
    typeof storedCoupon === 'string' &&
    Object.hasOwn(COUPONS, storedCoupon)
      ? storedCoupon
      : ''

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const wishlistCount = wishlist.length

  const totals = calculateCart(cart, couponCode)

  function addToCart(product, size, quantity = 1) {
    if (!product.sizes.includes(size)) {
      toast.error('Please select a valid size.')
      return
    }

    if (!product.inStock) {
      toast.error('This product is out of stock.')
      return
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return
    }

    const existing = cart.find(
      item =>
        item.productId === product.id &&
        item.size === size
    )

    if (
      (existing?.quantity || 0) + quantity >
      MAX_QUANTITY
    ) {
      toast.error(
        'Maximum 10 items per product and size.'
      )
      return
    }

    setStoredCart(previous => {
      const items = Array.isArray(previous)
        ? previous
        : []

      const found = items.find(
        item =>
          item?.productId === product.id &&
          item.size === size
      )

      if (found) {
        return items.map(item =>
          item?.productId === product.id &&
          item.size === size
            ? {
                ...item,
                quantity: Math.min(
                  MAX_QUANTITY,
                  item.quantity + quantity
                ),
              }
            : item
        )
      }

      return [
        ...items,
        {
          productId: product.id,
          size,
          quantity: Math.min(
            MAX_QUANTITY,
            quantity
          ),
        },
      ]
    })

    toast.success('Added to your shopping bag!')

    setCartOpen(true)
  }

  function removeFromCart(cartId) {
    setStoredCart(previous =>
      (Array.isArray(previous) ? previous : [])
        .filter(
          item =>
            `${item?.productId}-${item?.size}` !==
            cartId
        )
    )

    toast.success('Item removed from your bag.')
  }

  function updateQuantity(cartId, quantity) {
    if (!Number.isInteger(quantity)) return

    if (quantity <= 0) {
      removeFromCart(cartId)
      return
    }

    if (quantity > MAX_QUANTITY) {
      toast.error('Maximum quantity is 10.')
      return
    }

    setStoredCart(previous =>
      (Array.isArray(previous) ? previous : [])
        .map(item =>
          `${item?.productId}-${item?.size}` ===
          cartId
            ? { ...item, quantity }
            : item
        )
    )
  }

  function clearCart() {
    setStoredCart([])
    setCoupon('')
  }

  function isWishlisted(productId) {
    return wishlistIds.includes(productId)
  }

  function toggleWishlist(productId) {
    const exists = wishlistIds.includes(productId)

    setStoredWishlist(previous => {
      const ids = Array.isArray(previous)
        ? previous
        : []

      return ids.includes(productId)
        ? ids.filter(id => id !== productId)
        : [...ids, productId]
    })

    if (exists) {
      toast.success('Removed from your wishlist.')
    } else {
      toast.success('Saved to your wishlist!')
    }
  }

  function applyCoupon(code) {
    const normalized = code.trim().toUpperCase()

    if (!cart.length) {
      toast.error('Your shopping bag is empty.')
      return false
    }

    if (!Object.hasOwn(COUPONS, normalized)) {
      toast.error('Invalid coupon code.')
      return false
    }

    setCoupon(normalized)

    toast.success('Coupon applied successfully!')

    return true
  }

  function removeCoupon() {
    setCoupon('')
    toast.success('Coupon removed.')
  }

  return (
    <ShoppingContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        cartOpen,
        setCartOpen,
        couponCode,
        totals,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </ShoppingContext.Provider>
  )
}
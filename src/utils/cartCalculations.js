export const FREE_SHIPPING_THRESHOLD = 1499
export const SHIPPING_CHARGE = 99
export const MAX_QUANTITY = 10

export const COUPONS = {
  WELCOME10: {
    type: 'percentage',
    value: 10,
    description: '10% off your order',
  },

  MUTIYAAR15: {
    type: 'percentage',
    value: 15,
    description: '15% off your order',
  },

  FREESHIP: {
    type: 'shipping',
    value: 0,
    description: 'Free shipping',
  },
}

export function calculateCart(cart, couponCode = '') {
  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  )

  const coupon = Object.hasOwn(COUPONS, couponCode)
    ? COUPONS[couponCode]
    : null

  let discount = 0

  if (coupon?.type === 'percentage') {
    discount = Math.round(
      subtotal * coupon.value / 100
    )
  }

  const shipping =
    subtotal === 0 ||
    subtotal >= FREE_SHIPPING_THRESHOLD ||
    coupon?.type === 'shipping'
      ? 0
      : SHIPPING_CHARGE

  const total = Math.max(
    0,
    subtotal - discount + shipping
  )

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  )

  const shippingProgress = Math.min(
    100,
    subtotal / FREE_SHIPPING_THRESHOLD * 100
  )

  return {
    subtotal,
    discount,
    shipping,
    total,
    remainingForFreeShipping,
    shippingProgress,
  }
}
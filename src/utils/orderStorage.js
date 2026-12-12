import { getProductImages } from '../data/productImages'

const STORAGE_KEY = 'mutiyaar-orders-v1'

function migrateOrderImages(order) {
  return {
    ...order,

    items: order.items
      .filter(item =>
        item &&
        typeof item === 'object'
      )
      .map(item => {
        const images = getProductImages(item.slug)

        return {
          ...item,
          image: images[0] || item.image || null,
        }
      }),
  }
}


export function getOrders() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(stored)) {
      return []
    }

    return stored
      .filter(order =>
        order &&
        typeof order.id === 'string' &&
        Array.isArray(order.items) &&
        order.totals
      )
      .map(migrateOrderImages)

  } catch {
    return []
  }
}

export function generateOrderId() {
  const uniquePart = crypto.randomUUID()
    .replaceAll('-', '')
    .slice(0, 12)
    .toUpperCase()

  return `MK-${uniquePart}`
}

export function createOrder({
  cart,
  totals,
  couponCode,
  paymentMethod,
}) {
  const orderDate = new Date()

  const deliveryDate = new Date(orderDate)

  deliveryDate.setDate(
    deliveryDate.getDate() + 5
  )

  return {
    id: generateOrderId(),

    createdAt: orderDate.toISOString(),

    estimatedDelivery:
      deliveryDate.toISOString(),

    status: 'Confirmed (Demo)',

    paymentMethod,

    paymentStatus:
      paymentMethod === 'cod'
        ? 'Demo payment on delivery'
        : 'Simulated payment',

    couponCode,

    totals: {
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
    },

    items: cart.map(item => ({
      productId: item.productId,
      cartId: item.cartId,
      name: item.name,
      slug: item.slug,
      size: item.size,
      colour: item.colour,
      quantity: item.quantity,
      price: item.price,
      background: item.background,
      symbol: item.symbol,

      image:
        getProductImages(item.slug)[0] ||
        item.image ||
        null,
    })),
  }
}

export function saveOrder(order) {
  try {
    const previousOrders = getOrders()

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        order,
        ...previousOrders.filter(
          item => item.id !== order.id
        ),
      ].slice(0, 50))
    )

    return true

  } catch {
    return false
  }
}

export function getOrderById(orderId) {
  return getOrders().find(
    order => order.id === orderId
  )
}

export function clearOrderHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export function formatOrderDate(value) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Unavailable'
  }

  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
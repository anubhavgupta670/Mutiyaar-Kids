import products from '../data/products'

import useRecentlyViewed from '../hooks/useRecentlyViewed'

import FeaturedProducts from './FeaturedProducts'

export default function RecentlyViewed() {
  const recentIds = useRecentlyViewed()

  const recentProducts = recentIds
    .map(id =>
      products.find(product => product.id === id)
    )
    .filter(Boolean)
    .slice(0, 4)

  if (!recentProducts.length) return null

  return (
    <FeaturedProducts
      products={recentProducts}
      eyebrow="A little reminder"
      title="Seen something you love?"
      description="Rediscover the little favourites you explored recently."
      linkLabel="Keep exploring"
    />
  )
}
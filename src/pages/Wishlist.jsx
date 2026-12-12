import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'

import useShopping from '../hooks/useShopping'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const {
    wishlist,
    wishlistCount,
  } = useShopping()

  return (
    <main className="container-custom section-padding">

      <div className="mb-12 rounded-[32px] bg-[#ffb5a7] p-10 text-center md:p-20">

        <Heart
          size={35}
          strokeWidth={1.5}
          className="mx-auto mb-5"
        />

        <p className="eyebrow">
          Saved with love
        </p>

        <h1 className="my-5 text-5xl font-bold md:text-7xl">
          Little favourites.
        </h1>

        <p>
          {wishlistCount} saved {wishlistCount === 1
            ? 'product'
            : 'products'}
        </p>

      </div>

      {wishlist.length > 0 ? (

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">

          {wishlist.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      ) : (

        <div className="flex min-h-[350px] flex-col items-center justify-center text-center">

          <Heart
            size={75}
            strokeWidth={1}
          />

          <h2 className="my-5 text-4xl font-bold">
            Nothing saved yet.
          </h2>

          <p className="mb-7 max-w-sm text-black/60">
            Tap the little heart on your favourite
            products to save them for later.
          </p>

          <Link to="/shop" className="btn-dark">
            Discover the collection
            <ArrowRight size={18} />
          </Link>

        </div>

      )}

    </main>
  )
}
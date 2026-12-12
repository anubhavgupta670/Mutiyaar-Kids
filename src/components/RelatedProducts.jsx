import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'

export default function RelatedProducts({
  products,
  title = 'You might also love.',
  subtitle = 'More little favourites',
}) {
  if (!products.length) {
    return null
  }

  return (
    <section className="container-custom section-padding">

      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

        <div>

          <p className="eyebrow">
            {subtitle}
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-6xl">
            {title}
          </h2>

        </div>

        <Link
          to="/shop"
          className="flex items-center gap-2 text-sm font-bold"
        >
          Explore all
          <ArrowRight size={18} />
        </Link>

      </div>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">

        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </section>
  )
}
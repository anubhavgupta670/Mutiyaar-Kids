import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import ProductCard from './ProductCard'
import Reveal from './Reveal'

export default function FeaturedProducts({
  products = [],
  eyebrow = 'Little favourites',
  title = 'Made to be loved.',
  description,
  link = '/shop',
  linkLabel = 'Explore all',
}) {
  if (!products.length) return null

  return (
    <section className="container-custom section-padding">

      <Reveal>

        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">

          <div>

            <p className="eyebrow">
              {eyebrow}
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-6xl">
              {title}
            </h2>

            {description && (
              <p className="mt-4 max-w-xl text-sm leading-7 text-black/60">
                {description}
              </p>
            )}

          </div>

          <Link
            to={link}
            className="btn-outline"
          >
            {linkLabel}
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </Reveal>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-6">

        {products.map((product, index) => (

          <Reveal
            key={product.id}
            delay={Math.min(index * 0.08, 0.24)}
          >

            <ProductCard product={product} />

          </Reveal>

        ))}

      </div>

    </section>
  )
}
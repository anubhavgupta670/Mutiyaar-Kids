import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'

import collections from '../data/collections'
import products from '../data/products'

export default function Collections() {
  const favourites = products
    .filter(product => product.badge === 'Bestseller')
    .slice(0, 4)

  return (
    <main>

      <PageHero
        eyebrow="Curated with love"
        title="Little collections."
        accent="Big feelings."
        description="Discover colourful edits made for every mood, moment and little adventure."
        background="#ffda65"
      />

      <section className="container-custom section-padding space-y-10">

        {collections.map((collection, index) => (

          <article
            key={collection.id}
            className="grid overflow-hidden rounded-[32px] lg:grid-cols-2"
            style={{
              backgroundColor: collection.background,
            }}
          >

            <img
              src={collection.image}
              alt={`${collection.name} campaign`}
              loading="lazy"
              className={`h-[350px] w-full object-cover lg:h-[500px] ${
                index % 2 !== 0 ? 'lg:order-2' : ''
              }`}
            />

            <div className="flex flex-col items-start justify-center p-8 md:p-14">

              <p className="eyebrow">
                Collection 0{collection.id}
              </p>

              <h2 className="my-5 text-4xl font-bold md:text-6xl">
                {collection.name}
              </h2>

              <p className="mb-4 text-xl font-semibold">
                {collection.subtitle}
              </p>

              <p className="mb-8 max-w-lg leading-8">
                {collection.description}
              </p>

              <Link
                to={`/shop?category=${collection.category}`}
                className="btn-dark"
              >
                Explore collection
                <ArrowUpRight size={18} />
              </Link>

            </div>

          </article>

        ))}

      </section>

      <section className="container-custom pb-24">

        <p className="eyebrow">
          Loved by little originals
        </p>

        <h2 className="mb-10 mt-4 text-5xl font-bold">
          Little bestsellers.
        </h2>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">

          {favourites.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </section>

    </main>
  )
}
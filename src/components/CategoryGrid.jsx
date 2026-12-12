import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import { getCategoryImage } from '../data/productImages'

const categories = [
  {
    name: 'Tops',
    colour: '#ffda65',
    symbol: '✿',
    description: 'Everyday favourites',
  },
  {
    name: 'Sets',
    colour: '#ded2f7',
    symbol: '✦',
    description: 'Better together',
  },
  {
    name: 'Dresses',
    colour: '#ffb5a7',
    symbol: '❋',
    description: 'Made to twirl',
  },
  {
    name: 'Bottoms',
    colour: '#dce8c8',
    symbol: '☀',
    description: 'Room to move',
  },
]

function CategoryCard({ category }) {
  const image = getCategoryImage(category.name)

  const [imageFailed, setImageFailed] =
    useState(false)

  return (
    <Link
      to={`/shop?category=${category.name.toLowerCase()}`}
      className="group block overflow-hidden rounded-[28px] transition-shadow duration-300 hover:shadow-xl"
      style={{
        backgroundColor: category.colour,
      }}
    >

      {/* Category photograph */}

      <div className="relative aspect-[4/5] overflow-hidden">

        {image && !imageFailed ? (

          <img
            src={image}
            alt={`${category.name} clothing collection`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

        ) : (

          <div className="flex h-full items-center justify-center">

            <span
              aria-hidden="true"
              className="text-8xl md:text-9xl"
            >
              {category.symbol}
            </span>

          </div>

        )}

        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#fff9ef] transition-colors group-hover:bg-[#25231f] group-hover:text-white">

          <ArrowUpRight size={20} />

        </span>

      </div>

      {/* Category information */}

      <div className="p-5 md:p-6">

        <h3 className="text-2xl font-bold md:text-3xl">
          {category.name}
        </h3>

        <p className="mt-2 text-xs md:text-sm">
          {category.description}
        </p>

        <div className="mt-5 flex items-center gap-2 text-xs font-bold">

          Shop now

          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />

        </div>

      </div>

    </Link>
  )
}

export default function CategoryGrid() {
  return (
    <section className="container-custom pb-24">

      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

        <div>

          <p className="eyebrow">
            Find their favourites
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-6xl">
            Shop by category.
          </h2>

        </div>

        <Link
          to="/shop"
          className="flex items-center gap-2 text-sm font-bold"
        >
          View all products

          <ArrowRight size={18} />

        </Link>

      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">

        {categories.map(category => (

          <CategoryCard
            key={category.name}
            category={category}
          />

        ))}

      </div>

    </section>
  )
}
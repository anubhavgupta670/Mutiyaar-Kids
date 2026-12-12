import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Link,
  useNavigate,
} from 'react-router-dom'

import {
  Search,
  X,
  ArrowUpRight,
  PackageSearch,
} from 'lucide-react'

import products from '../data/products'
import formatCurrency from '../utils/formatCurrency'

const popularSearches = [
  'Tops',
  'Dresses',
  'Sets',
  'Sunshine',
  'Pink',
]

export default function SearchDrawer({ onClose }) {
  const [query, setQuery] = useState('')

  const dialogRef = useRef(null)
  const inputRef = useRef(null)

  const navigate = useNavigate()

  const normalizedQuery =
    query.trim().toLowerCase()

  const matches = normalizedQuery
    ? products.filter(product =>
        [
          product.name,
          product.category,
          product.colour,
          product.description,
        ]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : []

  useEffect(() => {
    const dialog = dialogRef.current

    if (dialog && !dialog.open) {
      dialog.showModal()
    }

    inputRef.current?.focus()

    return () => {
      if (dialog?.open) {
        dialog.close()
      }
    }
  }, [])

  function handleSubmit(event) {
    event.preventDefault()

    const value = query.trim()

    onClose()

    navigate(
      value
        ? `/shop?q=${encodeURIComponent(value)}`
        : '/shop'
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-title"
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="fixed inset-x-0 top-0 m-0 max-h-[90dvh] w-full max-w-none overflow-y-auto bg-[#fff9ef] p-0 text-[#25231f] shadow-2xl backdrop:bg-black/50"
    >

      <div className="container-custom py-8 md:py-12">

        {/* SEARCH HEADER */}

        <div className="mb-8 flex items-center justify-between gap-4">

          <div>

            <p className="eyebrow">
              Find a little favourite
            </p>

            <h2
              id="search-title"
              className="mt-3 text-3xl font-bold md:text-5xl"
            >
              Looking for something?
            </h2>

          </div>

          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="shrink-0 rounded-full bg-[#ffda65] p-3"
          >
            <X size={23} />
          </button>

        </div>

        {/* SEARCH INPUT */}

        <form
          onSubmit={handleSubmit}
          className="relative"
        >

          <Search
            size={23}
            className="absolute left-5 top-1/2 -translate-y-1/2"
          />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={event =>
              setQuery(event.target.value)
            }
            aria-label="Search product catalogue"
            placeholder="Search clothes, colours and more..."
            className="w-full rounded-full border border-black/15 bg-white py-5 pl-14 pr-20 text-sm md:text-lg"
          />

          <button
            type="submit"
            aria-label="View search results"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#25231f] p-3 text-white"
          >
            <ArrowUpRight size={22} />
          </button>

        </form>

        {/* POPULAR SEARCHES */}

        {!normalizedQuery ? (

          <div className="mt-8">

            <p className="mb-4 text-sm font-bold">
              Popular searches
            </p>

            <div className="flex flex-wrap gap-3">

              {popularSearches.map(item => (

                <button
                  type="button"
                  key={item}
                  onClick={() => setQuery(item)}
                  className="rounded-full bg-[#ded2f7] px-5 py-3 text-sm font-semibold transition-colors hover:bg-[#ffda65]"
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

        ) : matches.length > 0 ? (

          <div className="mt-8">

            {/* SEARCH RESULT COUNT */}

            <div className="mb-6 flex items-center justify-between gap-4">

              <p
                aria-live="polite"
                className="text-sm font-semibold"
              >
                {matches.length} matching products
              </p>

              <Link
                to={`/shop?q=${encodeURIComponent(query.trim())}`}
                onClick={onClose}
                className="text-sm font-bold underline"
              >
                View all
              </Link>

            </div>

            {/* PRODUCT SUGGESTIONS */}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {matches.slice(0, 6).map(product => (

                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-4 rounded-2xl border border-black/10 p-3 transition-colors hover:bg-white"
                >

                  <div
                    className="flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                    style={{
                      backgroundColor: product.background,
                    }}
                  >

                    {product.image ? (

                      <img
                        src={product.image}
                        alt={product.name}
                        decoding="async"
                        className="h-full w-full object-contain p-1"
                      />

                    ) : (

                      <span
                        aria-hidden="true"
                        className="text-5xl"
                      >
                        {product.symbol}
                      </span>

                    )}

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-xs capitalize text-black/50">
                      {product.category}
                    </p>

                    <h3 className="my-2 text-lg font-bold">
                      {product.name}
                    </h3>

                    <p className="text-sm font-semibold">
                      {formatCurrency(product.price)}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0"
                  />

                </Link>

              ))}

            </div>

          </div>

        ) : (

          /* EMPTY SEARCH RESULTS */

          <div className="py-12 text-center">

            <PackageSearch
              size={55}
              strokeWidth={1}
              className="mx-auto"
            />

            <h3 className="my-5 text-3xl font-bold">
              Nothing found.
            </h3>

            <p className="text-sm text-black/60">
              Try another product name or colour.
            </p>

          </div>

        )}

      </div>

    </dialog>
  )
}
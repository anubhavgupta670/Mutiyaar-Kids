import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, MessageCircle } from 'lucide-react'

import PageHero from '../components/PageHero'
import Accordion from '../components/Accordion'
import faqs from '../data/faqs'

const categories = [
  'All',
  ...new Set(faqs.map(item => item.category)),
]

export default function FAQ() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = faqs.filter(item => {

    const matchesCategory =
      category === 'All' ||
      item.category === category

    const query = search.trim().toLowerCase()

    const matchesSearch =
      `${item.question} ${item.answer}`
        .toLowerCase()
        .includes(query)

    return matchesCategory && matchesSearch
  })

  return (
    <main>

      <PageHero
        eyebrow="Frequently asked questions"
        title="Little questions."
        accent="Helpful answers."
        description="Everything you might want to know about our demonstration store."
        background="#dce8c8"
      />

      <section className="container-custom section-padding">

        <div className="mx-auto max-w-4xl">

          <div className="relative mb-8">

            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2"
            />

            <input
              type="search"
              value={search}
              onChange={event =>
                setSearch(event.target.value)
              }
              aria-label="Search frequently asked questions"
              placeholder="Find an answer..."
              className="w-full rounded-full border border-black/15 bg-white py-4 pl-14 pr-5"
            />

          </div>

          <div className="mb-10 flex flex-wrap gap-3">

            {categories.map(item => (

              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-full border px-5 py-3 text-xs font-semibold ${
                  category === item
                    ? 'border-[#25231f] bg-[#25231f] text-white'
                    : 'border-black/15 hover:bg-[#ffda65]'
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          <p
            aria-live="polite"
            className="mb-5 text-sm text-black/60"
          >
            {filtered.length} questions found
          </p>

          {filtered.length > 0 ? (

            <div className="rounded-[28px] border border-black/10 px-6 md:px-10">

              {filtered.map(item => (

                <Accordion
                  key={item.id}
                  title={item.question}
                >
                  {item.answer}
                </Accordion>

              ))}

            </div>

          ) : (

            <div className="rounded-[28px] bg-[#ded2f7] p-12 text-center">

              <h2 className="mb-5 text-3xl font-bold">
                No answers found.
              </h2>

              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setCategory('All')
                }}
                className="btn-dark"
              >
                Reset search
              </button>

            </div>

          )}

          <div className="mt-12 rounded-[28px] bg-[#ffda65] p-10 text-center">

            <MessageCircle
              size={40}
              className="mx-auto"
            />

            <h2 className="my-6 text-4xl font-bold">
              Still have a little question?
            </h2>

            <Link to="/contact" className="btn-dark">
              Contact us
            </Link>

          </div>

        </div>

      </section>

    </main>
  )
}
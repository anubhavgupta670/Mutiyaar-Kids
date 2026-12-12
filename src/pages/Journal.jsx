import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'

import PageHero from '../components/PageHero'
import articles from '../data/articles'

const categories = [
  'All',
  'Style',
  'Parenting',
  'Lifestyle',
]

export default function Journal() {
  const [category, setCategory] = useState('All')

  const visibleArticles =
    category === 'All'
      ? articles
      : articles.filter(
          article => article.category === category
        )

  return (
    <main>

      <PageHero
        eyebrow="The Mutiyaar journal"
        title="Little stories."
        accent="Big inspiration."
        description="Thoughts on childhood, colourful wardrobes, everyday adventures and finding joy in little things."
        background="#ded2f7"
      />

      <section className="container-custom section-padding">

        <div className="mb-12 flex flex-wrap justify-center gap-3">

          {categories.map(item => (

            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-6 py-3 text-sm font-semibold ${
                category === item
                  ? 'border-[#25231f] bg-[#25231f] text-white'
                  : 'border-black/15 hover:bg-[#ffda65]'
              }`}
            >
              {item}
            </button>

          ))}

        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {visibleArticles.map(article => (

            <article
              key={article.id}
              className="group overflow-hidden rounded-[28px] border border-black/10"
            >

              <Link
                to={`/journal/${article.slug}`}
                className="block overflow-hidden"
              >

                <img
                  src={article.image}
                  alt={`${article.title} editorial`}
                  loading="lazy"
                  className="h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

              </Link>

              <div
                className="p-7 md:p-10"
                style={{
                  backgroundColor: article.background,
                }}
              >

                <div className="flex items-center justify-between gap-3 text-xs font-semibold">

                  <span className="uppercase tracking-widest">
                    {article.category}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock size={14} />
                    {article.readTime}
                  </span>

                </div>

                <h2 className="my-5 text-4xl font-bold">
                  {article.title}
                </h2>

                <p className="mb-7 leading-7">
                  {article.excerpt}
                </p>

                <Link
                  to={`/journal/${article.slug}`}
                  className="btn-dark"
                >
                  Read the story
                  <ArrowUpRight size={17} />
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  )
}
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react'

import articles from '../data/articles'
import NotFound from './NotFound'

export default function JournalArticle() {
  const { slug } = useParams()

  const article = articles.find(
    item => item.slug === slug
  )

  if (!article) {
    return <NotFound />
  }

  const relatedArticles = articles
    .filter(item => item.id !== article.id)
    .slice(0, 2)

  return (
    <main className="container-custom section-padding">

      <Link
        to="/journal"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold"
      >
        <ArrowLeft size={18} />
        Back to journal
      </Link>

      <header className="mx-auto mb-10 max-w-4xl text-center">

        <p className="eyebrow">
          {article.category}
        </p>

        <h1 className="my-6 text-5xl font-bold md:text-8xl">
          {article.title}
        </h1>

        <p className="mx-auto max-w-2xl leading-8 text-black/65">
          {article.excerpt}
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm">

          <Clock size={17} />
          {article.readTime}

        </div>

      </header>

      <img
        src={article.image}
        alt={`${article.title} editorial`}
        className="h-[350px] w-full rounded-[32px] object-cover md:h-[600px]"
      />

      <article className="mx-auto max-w-3xl py-16">

        {article.content.map(section => (

          <section
            key={section.heading}
            className="mb-10"
          >

            <h2 className="mb-5 text-3xl font-bold">
              {section.heading}
            </h2>

            <p className="leading-9 text-black/70">
              {section.text}
            </p>

          </section>

        ))}

        <div className="rounded-[24px] bg-[#ffda65] p-8 text-center">

          <h2 className="mb-5 text-3xl font-bold">
            A little inspiration for your wardrobe.
          </h2>

          <Link to="/shop" className="btn-dark">
            Explore the shop
          </Link>

        </div>

      </article>

      <section className="border-t border-black/10 pt-12">

        <h2 className="mb-8 text-4xl font-bold">
          More little stories.
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          {relatedArticles.map(item => (

            <Link
              key={item.id}
              to={`/journal/${item.slug}`}
              className="rounded-[24px] p-8"
              style={{
                backgroundColor: item.background,
              }}
            >

              <p className="eyebrow">
                {item.category}
              </p>

              <h3 className="my-5 text-3xl font-bold">
                {item.title}
              </h3>

              <p className="mb-5 leading-7">
                {item.excerpt}
              </p>

              <span className="flex items-center gap-2 text-sm font-bold">
                Read story
                <ArrowUpRight size={17} />
              </span>

            </Link>

          ))}

        </div>

      </section>

    </main>
  )
}
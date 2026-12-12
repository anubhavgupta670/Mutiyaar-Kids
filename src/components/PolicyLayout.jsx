import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import PageHero from './PageHero'

export default function PolicyLayout({
  title,
  description,
  children,
}) {
  return (
    <main>

      <PageHero
        eyebrow="The little details"
        title={title}
        description={description}
        background="#dce8c8"
      />

      <article className="container-custom section-padding">

        <div className="mx-auto max-w-3xl">

          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

          <div className="mb-10 rounded-2xl bg-[#ffda65] p-5">

            <p className="font-bold">
              Demonstration website
            </p>

            <p className="mt-2 text-sm leading-7">
              Mutiyaar Kids is a frontend project.
              No actual purchases, payments or deliveries
              are processed.
            </p>

          </div>

          <div className="space-y-10 leading-8">
            {children}
          </div>

          <div className="mt-12 rounded-2xl bg-[#ded2f7] p-6">

            <h2 className="text-2xl font-bold">
              Have a little question?
            </h2>

            <p className="my-4 text-sm">
              Explore our frequently asked questions
              or visit the contact page.
            </p>

            <div className="flex flex-wrap gap-3">

              <Link to="/faq" className="btn-dark">
                Read FAQs
              </Link>

              <Link to="/contact" className="btn-outline">
                Contact us
              </Link>

            </div>

          </div>

        </div>

      </article>

    </main>
  )
}
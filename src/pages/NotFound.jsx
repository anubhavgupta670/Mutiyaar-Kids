import { Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="container-custom py-8">

      <section className="flex min-h-[70vh] flex-col items-center justify-center overflow-hidden rounded-[32px] bg-[#ffda65] p-8 text-center">

        <p className="eyebrow">
          A little wrong turn
        </p>

        <div className="relative my-5">

          <span className="absolute -right-4 top-0 rotate-12 text-5xl text-[#c94734]">
            ✦
          </span>

          <h1 className="text-[clamp(7rem,22vw,17rem)] font-bold leading-none tracking-tighter">
            404
          </h1>

          <span className="absolute -left-3 bottom-2 text-5xl text-[#c94734]">
            ✿
          </span>

        </div>

        <h2 className="my-5 text-4xl font-bold md:text-6xl">
          A little lost?
        </h2>

        <p className="mb-8 max-w-lg leading-8">
          This page seems to have wandered off on
          its own little adventure. Let's find
          something colourful instead.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <Link to="/" className="btn-dark">
            <ArrowLeft size={18} />
            Back to home
          </Link>

          <Link to="/shop" className="btn-outline">
            <ShoppingBag size={18} />
            Explore the shop
          </Link>

        </div>

      </section>

    </main>
  )
}
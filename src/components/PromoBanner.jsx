import { Link } from 'react-router-dom'

import {
  Copy,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import toast from 'react-hot-toast'
import Reveal from './Reveal'

export default function PromoBanner() {

  async function copyCoupon() {
    try {
      await navigator.clipboard.writeText(
        'WELCOME10'
      )

      toast.success('WELCOME10 copied!')

    } catch {
      toast.error(
        'Copy this code manually: WELCOME10'
      )
    }
  }

  return (
    <section className="container-custom py-10">

      <Reveal>

        <div className="relative overflow-hidden rounded-[32px] bg-[#ff775f] px-6 py-16 text-center md:py-24">

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -top-16 text-[220px] opacity-10"
          >
            ✿
          </span>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-10 text-[220px] opacity-10"
          >
            ✦
          </span>

          <div className="relative">

            <Sparkles
              size={32}
              className="mx-auto mb-5"
            />

            <p className="eyebrow">
              A little welcome gift
            </p>

            <h2 className="my-6 text-5xl font-bold md:text-8xl">
              Hello, happy!
            </h2>

            <p className="mx-auto mb-8 max-w-lg leading-8">
              Enjoy 10% off your demo order with
              our little welcome treat.
            </p>

            <button
              type="button"
              onClick={copyCoupon}
              aria-label="Copy WELCOME10 coupon"
              className="mx-auto flex items-center gap-4 rounded-xl border-2 border-dashed border-black/50 bg-[#fff9ef] px-8 py-4 font-bold tracking-widest"
            >
              WELCOME10
              <Copy size={19} />
            </button>

            <Link
              to="/shop"
              className="btn-dark mt-8"
            >
              Find your favourites
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </Reveal>

    </section>
  )
}
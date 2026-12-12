import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import toast from 'react-hot-toast'

import {
  ArrowUpRight,
  Truck,
  Heart,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import products from '../data/products'

import CategoryGrid from '../components/CategoryGrid'
import FeaturedProducts from '../components/FeaturedProducts'
import RecentlyViewed from '../components/RecentlyViewed'
import PromoBanner from '../components/PromoBanner'
import Reveal from '../components/Reveal'

const imagePath =
  `${import.meta.env.BASE_URL}images/`

const bestsellers = products
  .filter(product => product.badge === 'Bestseller')
  .slice(0, 4)

const newArrivals = products
  .filter(product => product.isNew)
  .sort((a, b) => b.id - a.id)
  .slice(0, 4)

const benefits = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders of ₹1,499 or more',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Designed for little originals',
  },
  {
    icon: ShieldCheck,
    title: 'Comfort First',
    description: 'Soft everyday essentials',
  },
  {
    icon: Sparkles,
    title: 'Big Personalities',
    description: 'Colourful and playful designs',
  },
]

export default function Home() {
  const [email, setEmail] = useState('')

  const reduceMotion = useReducedMotion()

  function handleNewsletter(event) {
    event.preventDefault()

    toast.success(
      'Thanks for trying our demo newsletter!'
    )

    setEmail('')
  }

  return (
    <main>

      {/* =================================
          HERO SECTION
      ================================= */}

      <section className="container-custom grid items-stretch gap-5 py-6 lg:grid-cols-2">

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="relative flex min-h-[500px] flex-col items-start justify-center overflow-hidden rounded-[32px] bg-[#ffda65] p-8 md:p-14 lg:min-h-[650px]"
        >

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-10 text-[280px] opacity-5"
          >
            ✿
          </span>

          <div className="relative">

            <p className="eyebrow">
              The little label with a lot of heart
            </p>

            <h1 className="my-8 text-[clamp(3.5rem,7vw,7.5rem)] font-bold leading-[0.95] tracking-tight">

              Dress them

              <br />

              <em className="text-[#c94734]">
                loudly.
              </em>

            </h1>

            <p className="mb-8 max-w-md text-base leading-8 md:text-lg">

              Playful clothes for tiny originals.
              Soft enough for a nap, expressive
              enough for the family photo.

            </p>

            <Link
              to="/shop"
              className="btn-dark"
            >
              Explore the edit
              <ArrowUpRight size={19} />
            </Link>

            <p className="mt-12 text-xs font-semibold uppercase tracking-widest">

              ✳ Designed in India, for everywhere.

            </p>

          </div>

        </motion.div>

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0 }
          }
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="relative min-h-[450px] overflow-hidden rounded-[32px]"
        >

          <img
            src={`${imagePath}hero-campaign.webp`}
            alt="Mutiyaar Kids clothing campaign"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute right-6 top-6 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-[#ff775f] text-center font-bold">

            NEW

            <br />

            DROP

            <span className="text-2xl">
              01
            </span>

          </div>

        </motion.div>

      </section>

      {/* =================================
          BRAND TICKER
      ================================= */}

      <div className="overflow-hidden bg-[#ff775f] py-5">

        <div
          className={`flex w-max ${
            reduceMotion ? '' : 'animate-marquee'
          }`}
        >

          {[0, 1].map(group => (

            <div
              key={group}
              className="flex shrink-0 items-center gap-12 pr-12"
              aria-hidden={group === 1}
            >

              {Array.from({ length: 4 }).map(
                (_, index) => (

                  <span
                    key={index}
                    className="whitespace-nowrap text-sm font-bold tracking-[0.2em]"
                  >
                    COLOUR ✦ COMFORT ✦ CHARACTER ✦
                  </span>

                )
              )}

            </div>

          ))}

        </div>

      </div>

      {/* =================================
          BRAND INTRODUCTION
      ================================= */}

      <section className="container-custom section-padding text-center">

        <Reveal>

          <p className="eyebrow">
            Welcome to Mutiyaar
          </p>

          <h2 className="my-6 text-5xl font-bold leading-tight md:text-7xl">

            Childhood is a

            <br />

            <em className="text-[#c94734]">
              colourful
            </em>

            {' '}thing.

          </h2>

          <p className="mx-auto max-w-2xl leading-8 text-black/60">

            We make clothes that leave room for big
            feelings, messy lunches, wild ideas and
            one more bedtime story.

          </p>

        </Reveal>

      </section>

      {/* =================================
          SHOP BY CATEGORY
      ================================= */}

      <CategoryGrid />

      {/* =================================
          BESTSELLERS
      ================================= */}

      <FeaturedProducts
        products={bestsellers}
        eyebrow="The little favourites"
        title="Made to be loved."
        description="Discover our bestselling colourful essentials for everyday little adventures."
        linkLabel="Shop all favourites"
      />

      {/* =================================
          FEATURED COLLECTION
      ================================= */}

      <section className="bg-[#ded2f7]">

        <div className="container-custom grid items-center gap-12 py-16 lg:grid-cols-2">

          <Reveal direction="right">

            <img
              src={`${imagePath}product-still-life.webp`}
              alt="The Mutiyaar Kids collection"
              loading="lazy"
              decoding="async"
              className="h-[450px] w-full rounded-[30px] object-cover"
            />

          </Reveal>

          <Reveal direction="left">

            <p className="eyebrow">
              The current mood
            </p>

            <h2 className="my-6 text-5xl font-bold md:text-7xl">

              Wear your

              <br />

              <em>happy.</em>

            </h2>

            <p className="mb-8 max-w-md leading-8">

              A little colour, a little comfort,
              and a whole lot of personality.
              Discover our playful everyday collection.

            </p>

            <Link
              to="/collections"
              className="btn-dark"
            >
              Shop the collection
              <ArrowUpRight size={18} />
            </Link>

          </Reveal>

        </div>

      </section>

      {/* =================================
          NEW ARRIVALS
      ================================= */}

      <FeaturedProducts
        products={newArrivals}
        eyebrow="Fresh little things"
        title="Just landed."
        description="Meet the newest additions to our colourful little wardrobe."
        linkLabel="Explore new favourites"
      />

      {/* =================================
          PROMOTIONAL BANNER
      ================================= */}

      <PromoBanner />

      {/* =================================
          BRAND STORY
      ================================= */}

      <section className="container-custom section-padding grid items-center gap-12 lg:grid-cols-2">

        <Reveal direction="right">

          <p className="eyebrow">
            A little about us
          </p>

          <h2 className="my-6 text-5xl font-bold md:text-7xl">

            Small clothes.

            <br />

            <em className="text-[#c94734]">
              Big feelings.
            </em>

          </h2>

          <p className="mb-8 max-w-lg leading-8 text-black/60">

            Childhood isn't meant to be ordinary.
            We believe in celebrating little
            personalities through playful colours,
            comfortable clothing and thoughtful
            designs.

          </p>

          <Link
            to="/about"
            className="btn-dark"
          >
            Our story
            <ArrowUpRight size={18} />
          </Link>

        </Reveal>

        <Reveal direction="left">

          <img
            src={`${imagePath}about-editorial.webp`}
            alt="The story behind Mutiyaar Kids"
            loading="lazy"
            decoding="async"
            className="h-[500px] w-full rounded-[30px] object-cover"
          />

        </Reveal>

      </section>

      {/* =================================
          STORE BENEFITS
      ================================= */}

      <section className="border-y border-black/10">

        <div className="container-custom grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">

          {benefits.map(({
            icon: Icon,
            title,
            description,
          }, index) => (

            <Reveal
              key={title}
              delay={index * 0.06}
              className="text-center"
            >

              <Icon
                size={30}
                strokeWidth={1.5}
                className="mx-auto mb-4"
              />

              <p className="font-bold">
                {title}
              </p>

              <p className="mt-2 text-xs text-black/60">
                {description}
              </p>

            </Reveal>

          ))}

        </div>

      </section>

      {/* =================================
          RECENTLY VIEWED PRODUCTS
      ================================= */}

      <RecentlyViewed />

      {/* =================================
          NEWSLETTER
      ================================= */}

      <section className="bg-[#ffda65] px-5 py-24 text-center">

        <Reveal>

          <p className="eyebrow">
            Good things in your inbox
          </p>

          <h2 className="my-6 text-5xl font-bold md:text-7xl">
            A little more joy.
          </h2>

          <p className="mx-auto mb-8 max-w-lg">

            New drops, little stories and colourful
            surprises. Straight to your inbox.

          </p>

          <form
            onSubmit={handleNewsletter}
            className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row"
          >

            <input
              type="email"
              aria-label="Email address"
              placeholder="Your email address"
              value={email}
              onChange={event =>
                setEmail(event.target.value)
              }
              required
              className="min-w-0 flex-1 rounded-full border border-black/20 bg-white px-6 py-4"
            />

            <button
              type="submit"
              className="btn-dark"
            >
              Count me in!
            </button>

          </form>

          <p className="mt-4 text-xs text-black/60">

            Demo newsletter — no emails are sent.

          </p>

        </Reveal>

      </section>

    </main>
  )
}
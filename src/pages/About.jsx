import { Link } from 'react-router-dom'

import {
  Heart,
  Sparkles,
  Sun,
  Palette,
  ArrowUpRight,
} from 'lucide-react'

import PageHero from '../components/PageHero'

const imagePath = `${import.meta.env.BASE_URL}images/`

const values = [
  {
    icon: Heart,
    title: 'Comfort comes first.',
    description:
      'Little clothes should leave plenty of room for movement, imagination and growing.',
    colour: '#ffb5a7',
  },
  {
    icon: Palette,
    title: 'Colour is for everyone.',
    description:
      'We celebrate playful colours and the freedom to express individual personalities.',
    colour: '#ffda65',
  },
  {
    icon: Sparkles,
    title: 'Celebrate individuality.',
    description:
      'Every little original deserves to feel comfortable being exactly who they are.',
    colour: '#ded2f7',
  },
  {
    icon: Sun,
    title: 'Find joy in little things.',
    description:
      'Ordinary days can become extraordinary memories with a little imagination.',
    colour: '#dce8c8',
  },
]

export default function About() {
  return (
    <main>

      <PageHero
        eyebrow="The story behind the little label"
        title="Small clothes."
        accent="Big dreams."
        description="Mutiyaar Kids celebrates childhood in all its colourful, curious and wonderfully imperfect glory."
        background="#ffb5a7"
      />

      <section className="container-custom section-padding grid items-center gap-12 lg:grid-cols-2">

        <img
          src={`${imagePath}about-editorial.webp`}
          alt="Mutiyaar Kids editorial campaign"
          className="h-[450px] w-full rounded-[32px] object-cover md:h-[600px]"
        />

        <div>

          <p className="eyebrow">
            Our little story
          </p>

          <h2 className="my-6 text-5xl font-bold md:text-6xl">
            Childhood is not meant to be ordinary.
          </h2>

          <div className="space-y-5 leading-8 text-black/65">

            <p>
              Mutiyaar Kids is a creative clothing brand
              concept inspired by the joy, curiosity and
              individuality of childhood.
            </p>

            <p>
              We imagine a wardrobe filled with playful
              colours, comfortable silhouettes and little
              details that make everyday moments special.
            </p>

            <p>
              From messy adventures to quiet afternoons,
              our design philosophy celebrates children
              being wonderfully themselves.
            </p>

          </div>

          <Link to="/shop" className="btn-dark mt-8">
            Discover the collection
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

      <section className="bg-[#ded2f7] py-20">

        <div className="container-custom text-center">

          <p className="eyebrow">
            What we believe in
          </p>

          <h2 className="my-6 text-5xl font-bold md:text-7xl">
            A little more heart.
          </h2>

          <p className="mx-auto max-w-2xl leading-8">
            Clothing should be about more than looking
            good. It should be about feeling free.
          </p>

        </div>

      </section>

      <section className="container-custom section-padding">

        <div className="grid gap-5 md:grid-cols-2">

          {values.map(({
            icon: Icon,
            title,
            description,
            colour,
          }) => (

            <article
              key={title}
              className="rounded-[28px] p-8 md:p-12"
              style={{ backgroundColor: colour }}
            >

              <Icon size={42} strokeWidth={1.5} />

              <h3 className="my-6 text-3xl font-bold">
                {title}
              </h3>

              <p className="leading-8">
                {description}
              </p>

            </article>

          ))}

        </div>

      </section>

      <section className="bg-[#ffda65] px-6 py-20 text-center">

        <p className="eyebrow">
          Our little philosophy
        </p>

        <h2 className="mx-auto my-8 max-w-4xl text-5xl font-bold md:text-7xl">
          Let little people be
          <em className="text-[#c94734]">
            {' '}big personalities.
          </em>
        </h2>

        <Link to="/collections" className="btn-dark">
          Explore our collections
        </Link>

      </section>

    </main>
  )
}
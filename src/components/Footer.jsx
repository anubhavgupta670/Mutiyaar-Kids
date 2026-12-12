import { Link } from 'react-router-dom'
import { Heart, Mail, ArrowUpRight } from 'lucide-react'

const exploreLinks = [
  ['Shop All', '/shop'],
  ['Collections', '/collections'],
  ['Our Story', '/about'],
  ['Journal', '/journal'],
]

const helpLinks = [
  ['My Orders', '/orders'],
  ['Contact Us', '/contact'],
  ['FAQs', '/faq'],
  ['Shipping & Returns', '/shipping'],
  ['Size Guide', '/size-guide'],
]

export default function Footer() {
  return (
    <footer className="bg-[#25231f] text-[#fff9ef]">

      <div className="container-custom grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand Information */}

        <div>
          <Link to="/" className="text-3xl font-bold">
            mutiyaar
            <span className="text-[#ff775f]">
              kids.
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
            Playful clothes for tiny originals.
            Designed in India with a little extra love.
          </p>

          <p className="mt-6 text-xs uppercase tracking-widest text-[#ffda65]">
            Little clothes. Big personalities.
          </p>
        </div>

        {/* Explore Links */}

        <div>
          <h3 className="mb-5 text-xl">
            Explore
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/70">

            {exploreLinks.map(([name, path]) => (
              <Link
                key={path}
                to={path}
                className="transition-colors hover:text-[#ffda65]"
              >
                {name}
              </Link>
            ))}

          </div>
        </div>

        {/* Help Links */}

        <div>
          <h3 className="mb-5 text-xl">
            Need Help?
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/70">

            {helpLinks.map(([name, path]) => (
              <Link
                key={path}
                to={path}
                className="transition-colors hover:text-[#ffda65]"
              >
                {name}
              </Link>
            ))}

          </div>
        </div>

        {/* Contact Section */}

        <div>
          <h3 className="mb-5 text-xl">
            Say Hello!
          </h3>

          <p className="text-sm leading-7 text-white/60">
            Little questions, big ideas?
            We'd love to hear from you.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/30 px-5 py-3 text-sm transition-colors hover:bg-white hover:text-black"
          >
            <Mail size={17} />
            Get in touch
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </div>

      {/* Large Brand Typography */}

      <div className="container-custom overflow-hidden border-t border-white/10 py-8">

        <p className="text-center text-[13vw] font-bold leading-none tracking-tighter text-white/10">
          mutiyaarkids.
        </p>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/60 md:flex-row">

          <p>
            © {new Date().getFullYear()} Mutiyaar Kids.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Made with
            <Heart
              size={13}
              className="text-[#ff775f]"
            />
            in India
          </p>

          <div className="flex gap-5">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>

        </div>

      </div>

    </footer>
  )
}
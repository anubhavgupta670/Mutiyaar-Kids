import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  Menu,
  X,
  Search,
  Heart,
  ShoppingBag,
} from 'lucide-react'

import useShopping from '../hooks/useShopping'
import SearchDrawer from './SearchDrawer'

const announcements = [
  '✦ Free shipping on orders of ₹1,499 or more ✦',
  '✦ Designed in India, made with love ✦',
  '✦ Little clothes. Big personalities. ✦',
]

const links = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
  { name: 'Collections', path: '/collections' },
  { name: 'Our Story', path: '/about' },
  { name: 'Journal', path: '/journal' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [announcement, setAnnouncement] = useState(0)

  const {
    cartCount,
    wishlistCount,
    setCartOpen,
  } = useShopping()

  useEffect(() => {
    const timer = setInterval(() => {

      setAnnouncement(previous =>
        (previous + 1) % announcements.length
      )

    }, 4000)

    return () => clearInterval(timer)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#fff9ef]">

      {/* ANNOUNCEMENT BAR */}

      <div className="bg-[#ffda65] px-4 py-2.5 text-center text-[11px] font-bold tracking-wider">
        {announcements[announcement]}
      </div>

      {/* MAIN NAVBAR */}

      <div className="container-custom flex h-20 items-center justify-between gap-3">

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen(previous => !previous)
          }
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* BRAND LOGO */}

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl font-bold tracking-tighter sm:text-3xl"
        >
          mutiyaar
          <span className="text-[#ff775f]">
            kids.
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >

          {links.map(link => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `nav-link text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#c94734]'
                    : 'hover:text-[#c94734]'
                }`
              }
            >
              {link.name}
            </NavLink>

          ))}

        </nav>

        {/* NAVIGATION ICONS */}

        <div className="flex items-center gap-4">

          {/* SEARCH */}

          <button
            type="button"
            aria-label="Search products"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onClick={() => {
              setMenuOpen(false)
              setSearchOpen(true)
            }}
            className="transition-colors hover:text-[#c94734]"
          >
            <Search size={21} />
          </button>

          {/* WISHLIST */}

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} saved products`}
            className="relative hidden transition-colors hover:text-[#c94734] sm:block"
          >

            <Heart size={21} />

            {wishlistCount > 0 && (

              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff775f] px-1 text-[10px] font-bold text-[#25231f]">
                {wishlistCount}
              </span>

            )}

          </Link>

          {/* SHOPPING BAG */}

          <button
            type="button"
            aria-label={`Open shopping bag, ${cartCount} items`}
            onClick={() => {
              setMenuOpen(false)
              setCartOpen(true)
            }}
            className="relative transition-colors hover:text-[#c94734]"
          >

            <ShoppingBag size={22} />

            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff775f] px-1 text-[10px] font-bold text-[#25231f]">
              {cartCount}
            </span>

          </button>

        </div>

      </div>

      {/* MOBILE NAVIGATION */}

      {menuOpen && (

        <nav
          aria-label="Mobile navigation"
          className="animate-fade-in border-t border-black/10 bg-[#fff9ef] p-6 lg:hidden"
        >

          {links.map(link => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block border-b border-black/10 py-4 text-lg font-semibold ${
                  isActive
                    ? 'text-[#c94734]'
                    : ''
                }`
              }
            >
              {link.name}
            </NavLink>

          ))}

          <Link
            to="/wishlist"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 border-b border-black/10 py-4 font-semibold"
          >
            <Heart size={19} />
            Wishlist ({wishlistCount})
          </Link>

          <Link
            to="/orders"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 py-4 font-semibold"
          >
            <ShoppingBag size={19} />
            My Orders
          </Link>

        </nav>

      )}

      {/* SEARCH DRAWER */}

      {searchOpen && (

        <SearchDrawer
          onClose={() => setSearchOpen(false)}
        />

      )}

    </header>
  )
}
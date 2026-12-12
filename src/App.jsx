import { useEffect, lazy, Suspense } from "react";

import { Routes, Route, useLocation } from "react-router-dom";

import { Toaster } from "react-hot-toast";
import { ArrowUp } from "lucide-react";

// ========================================
// GLOBAL COMPONENTS
// ========================================

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ScrollProgress from "./components/ScrollProgress";

import PageLoader from "./components/PageLoader";
import ErrorBoundary from "./components/ErrorBoundary";
import SEO from "./components/SEO";

// ========================================
// EAGER-LOADED HOMEPAGE
// ========================================

import Home from "./pages/Home";

// ========================================
// LAZY-LOADED SHOPPING PAGES
// ========================================

const Shop = lazy(() => import("./pages/Shop"));

const ProductDetails = lazy(() => import("./pages/ProductDetails"));

const Cart = lazy(() => import("./pages/Cart"));

const Wishlist = lazy(() => import("./pages/Wishlist"));

// ========================================
// CHECKOUT AND ORDERS
// ========================================

const Checkout = lazy(() => import("./pages/Checkout"));

const OrderSuccess = lazy(() => import("./pages/OrderSuccess"));

const OrderHistory = lazy(() => import("./pages/OrderHistory"));

// ========================================
// BRAND PAGES
// ========================================

const Collections = lazy(() => import("./pages/Collections"));

const About = lazy(() => import("./pages/About"));

const Journal = lazy(() => import("./pages/Journal"));

const JournalArticle = lazy(() => import("./pages/JournalArticle"));

// ========================================
// CUSTOMER SUPPORT
// ========================================

const Contact = lazy(() => import("./pages/Contact"));

const FAQ = lazy(() => import("./pages/FAQ"));

const SizeGuidePage = lazy(() => import("./pages/SizeGuidePage"));

const ShippingReturns = lazy(() => import("./pages/ShippingReturns"));

// ========================================
// POLICY PAGES
// ========================================

const DataNotice = lazy(() => import("./pages/DataNotice"));

const Terms = lazy(() => import("./pages/Terms"));

// ========================================
// ERROR PAGE
// ========================================

const NotFound = lazy(() => import("./pages/NotFound"));

// ========================================
// SCROLL RESTORATION
// ========================================

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })

    const frame = requestAnimationFrame(() => {
      const content =
        document.getElementById('main-content')

      content?.focus({
        preventScroll: true,
      })
    })

    return () => {
      cancelAnimationFrame(frame)
    }

  }, [pathname])

  return null
}

// ========================================
// MAIN APPLICATION
// ========================================

export default function App() {
  const { pathname } = useLocation();

  return (
    <ErrorBoundary>
      <SEO />

      <ScrollToTop />

      <ScrollProgress />

      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();

          const content = document.getElementById("main-content");

          content?.focus();
          content?.scrollIntoView();
        }}
      >
        Skip to content
      </a>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#25231f",
            color: "#fff9ef",
            borderRadius: "14px",
          },
        }}
      />

      <Navbar />

      <div id="main-content" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* HOME */}

              <Route path="/" element={<Home />} />

              {/* SHOPPING */}

              <Route path="/shop" element={<Shop />} />

              <Route path="/product/:slug" element={<ProductDetails />} />

              <Route path="/cart" element={<Cart />} />

              <Route path="/wishlist" element={<Wishlist />} />

              {/* CHECKOUT */}

              <Route path="/checkout" element={<Checkout />} />

              <Route
                path="/order-success/:orderId"
                element={<OrderSuccess />}
              />

              <Route path="/orders" element={<OrderHistory />} />

              {/* BRAND PAGES */}

              <Route path="/collections" element={<Collections />} />

              <Route path="/about" element={<About />} />

              {/* JOURNAL */}

              <Route path="/journal" element={<Journal />} />

              <Route path="/journal/:slug" element={<JournalArticle />} />

              {/* CUSTOMER SUPPORT */}

              <Route path="/contact" element={<Contact />} />

              <Route path="/faq" element={<FAQ />} />

              <Route path="/size-guide" element={<SizeGuidePage />} />

              <Route path="/shipping" element={<ShippingReturns />} />

              {/* POLICIES */}

              <Route path="/privacy" element={<DataNotice />} />

              <Route path="/terms" element={<Terms />} />

              {/* CUSTOM 404 */}

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </div>

      <Footer />

      <CartDrawer />

      {/* BACK TO TOP */}

      <button
        type="button"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,

            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "instant"
              : "smooth",
          })
        }
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25231f] text-white shadow-lg transition-colors hover:bg-[#c94734]"
      >
        <ArrowUp size={20} />
      </button>
    </ErrorBoundary>
  );
}

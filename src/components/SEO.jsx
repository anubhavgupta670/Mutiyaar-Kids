import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import products from '../data/products'
import articles from '../data/articles'

import {
  siteConfig,
  pageSEO,
  categorySEO,
} from '../data/seo'

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  )

  if (!element) {
    element = document.createElement('meta')

    element.setAttribute(attribute, key)

    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function getAbsoluteImage(image) {
  const base = new URL(
    import.meta.env.BASE_URL,
    window.location.origin
  )

  return new URL(
    image || siteConfig.image,
    base
  ).href
}

function getPageMetadata(pathname, search) {
  const path =
    pathname.replace(/\/+$/, '') || '/'

  const metadata = {
    title: 'Page Not Found',
    description:
      'This little page seems to have wandered off.',
    image: siteConfig.image,
    type: 'website',
  }

  // Standard website pages

  if (pageSEO[path]) {
    Object.assign(metadata, pageSEO[path])
  }

  // Shop category pages

  if (path === '/shop') {
    const params = new URLSearchParams(search)

    const category = params.get('category')

    const query = params.get('q')

    if (category && categorySEO[category]) {
      Object.assign(
        metadata,
        categorySEO[category]
      )
    }

    if (query?.trim()) {
      metadata.title =
        `Search results for "${query.trim().slice(0, 80)}"`
    }
  }

  // Individual product pages

  if (path.startsWith('/product/')) {
    const slug = path.split('/')[2]

    const product = products.find(
      item => item.slug === slug
    )

    if (product) {
      metadata.title = product.name

      metadata.description =
        product.description

      metadata.image =
        product.image || siteConfig.image
    }
  }

  // Individual journal articles

  if (path.startsWith('/journal/')) {
    const slug = path.split('/')[2]

    const article = articles.find(
      item => item.slug === slug
    )

    if (article) {
      metadata.title = article.title

      metadata.description = article.excerpt

      metadata.image =
        article.image || siteConfig.image

      metadata.type = 'article'
    }
  }

  // Order confirmation

  if (path.startsWith('/order-success/')) {
    metadata.title = 'Order Confirmed'

    metadata.description =
      'Your demonstration order has been placed successfully.'
  }

  return metadata
}

export default function SEO() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    const metadata = getPageMetadata(
      pathname,
      search
    )

    const title =
      pathname === '/'
        ? siteConfig.title
        : `${metadata.title} | ${siteConfig.name}`

    const description =
      metadata.description ||
      siteConfig.description

    const image = getAbsoluteImage(
      metadata.image
    )

    // Browser tab title

    document.title = title

    // Standard metadata

    setMeta(
      'name',
      'description',
      description
    )

    // Keep this private demonstration project
    // out of search engine indexes.

    setMeta(
      'name',
      'robots',
      'noindex, nofollow'
    )

    // Open Graph metadata

    setMeta('property', 'og:title', title)

    setMeta(
      'property',
      'og:description',
      description
    )

    setMeta(
      'property',
      'og:image',
      image
    )

    setMeta(
      'property',
      'og:type',
      metadata.type
    )

    setMeta(
      'property',
      'og:site_name',
      siteConfig.name
    )

    setMeta(
      'property',
      'og:locale',
      siteConfig.locale
    )

    // Social sharing metadata

    setMeta(
      'name',
      'twitter:card',
      'summary_large_image'
    )

    setMeta(
      'name',
      'twitter:title',
      title
    )

    setMeta(
      'name',
      'twitter:description',
      description
    )

    setMeta(
      'name',
      'twitter:image',
      image
    )

  }, [pathname, search])

  return null
}
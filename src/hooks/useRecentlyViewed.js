import { useEffect, useState } from 'react'

const STORAGE_KEY = 'mutiyaar-recently-viewed'
const MAX_ITEMS = 8

function readRecentlyViewed() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    return Array.isArray(stored)
      ? stored.filter(id => Number.isInteger(id))
      : []

  } catch {
    return []
  }
}

export default function useRecentlyViewed(productId) {
  const [recentIds, setRecentIds] = useState(
    readRecentlyViewed
  )

  useEffect(() => {
    if (!productId) return

    const previous = readRecentlyViewed()

    const updated = [
      productId,
      ...previous.filter(id => id !== productId),
    ].slice(0, MAX_ITEMS)

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      )
    } catch {
      // Storage may be unavailable.
    }

    // Notify subscribers after recording the view.
    window.dispatchEvent(
      new Event('mutiyaar-recently-viewed')
    )

  }, [productId])

  useEffect(() => {
    function syncRecentlyViewed() {
      setRecentIds(readRecentlyViewed())
    }

    window.addEventListener(
      'mutiyaar-recently-viewed',
      syncRecentlyViewed
    )

    window.addEventListener(
      'storage',
      syncRecentlyViewed
    )

    syncRecentlyViewed()

    return () => {
      window.removeEventListener(
        'mutiyaar-recently-viewed',
        syncRecentlyViewed
      )

      window.removeEventListener(
        'storage',
        syncRecentlyViewed
      )
    }
  }, [])

  return recentIds.filter(id => id !== productId)
}
import { useEffect } from 'react'

/**
 * Sets document.title and meta description for SEO on each route.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | elx` : 'elx — Engineering Digital Products'
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
  }, [title, description])
}

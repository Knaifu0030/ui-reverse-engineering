import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Start each new page at the top (the browser keeps scroll position on client-side navigation). */
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Braces matter: scrollTo returns a Promise in current Chrome, and an effect must not return one.
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

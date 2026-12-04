import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnnouncementBar } from './AnnouncementBar'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** True while the dark home hero is still under the navbar, so the bars above it stay dark too. */
function useOverHero() {
  const home = useLocation().pathname === '/'
  const [over, setOver] = useState(home)
  useEffect(() => {
    if (!home) {
      setOver(false)
      return
    }
    const check = () => {
      const below = document.getElementById('explore')
      setOver(!below || below.getBoundingClientRect().top > 72)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [home])
  return home && over
}

/** Storefront shell: announcement strip + sticky navbar above every page, footer below. */
export function PublicLayout() {
  const dark = useOverHero()
  return (
    <div className="flex min-h-dvh flex-col">
      <AnnouncementBar dark={dark} />
      <Navbar dark={dark} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

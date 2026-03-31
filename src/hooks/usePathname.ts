import { useEffect, useState } from 'react'

function getPathname() {
  return window.location.pathname || '/'
}

export function navigate(path: string, replace = false) {
  if (window.location.pathname === path) {
    return
  }

  if (replace) {
    window.history.replaceState({}, '', path)
  } else {
    window.history.pushState({}, '', path)
  }

  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function usePathname() {
  const [pathname, setPathname] = useState(() => getPathname())

  useEffect(() => {
    const handleChange = () => setPathname(getPathname())
    window.addEventListener('popstate', handleChange)
    return () => window.removeEventListener('popstate', handleChange)
  }, [])

  return pathname
}

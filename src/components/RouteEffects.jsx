import { useEffect } from "react"
import { useLocation } from "react-router-dom"

const titles = {
  "/": "Financial planning, tax and accounting services",
  "/about": "About us",
  "/services": "Services",
  "/contact": "Contact",
  "/faq": "FAQ",
  "/privacyPolicy": "Privacy Policy",
  "/termsOfService": "Terms of Service",
}

// Sets the page title and scrolls to the linked section, or to the top, on every navigation.
export default function RouteEffects() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    document.title = `${titles[pathname] ?? "Page not found"} | ProFinance`
  }, [pathname])

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

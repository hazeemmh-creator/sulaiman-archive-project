"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { FaBars, FaChevronDown, FaTimes } from "react-icons/fa"

const menus = [
  {
    label: "About",
    items: [
      { href: "/about/biography", title: "Biography", subtitle: "Life, scholarship, and service" },
      { href: "/timeline", title: "Timeline", subtitle: "Milestones by era" },
      { href: "/quotes", title: "Quotes", subtitle: "The Amana philosophy" },
    ],
  },
  {
    label: "Impact",
    items: [
      { href: "/impact", title: "Impact Dashboard", subtitle: "Metrics and major achievements" },
      { href: "/themes/visionary-reformer", title: "Visionary Reformer", subtitle: "Governance and policy" },
      { href: "/themes/institutional-builder", title: "Institutional Builder", subtitle: "NILDS and LeCeSA" },
      { href: "/themes/academic-architect", title: "Academic Architect", subtitle: "Education and mentorship" },
      { href: "/themes/inclusive-leader", title: "Inclusive Leader", subtitle: "Gender, youth, and community" },
      { href: "/themes/global-connector", title: "Global Connector", subtitle: "Partnerships and diplomacy" },
    ],
  },
  {
    label: "Archive",
    items: [
      { href: "/library", title: "Knowledge Vault", subtitle: "Programmes and documents" },
      { href: "/partnerships", title: "Partnerships Observatory", subtitle: "Provenance-graded institutional dossiers" },
      { href: "/speeches", title: "Speeches", subtitle: "Public voice and civic engagement" },
      { href: "/legacy-wall", title: "Legacy Wall", subtitle: "Recognition and historic moments" },
      { href: "/testimonials", title: "Voices of Amana", subtitle: "Human impact stories" },
    ],
  },
  {
    label: "Updates",
    items: [
      { href: "/blog", title: "Insights", subtitle: "Commentary and reflections" },
      { href: "/news/caeep-2026", title: "CAEEP 2026", subtitle: "Executive education pathway" },
      { href: "/news/afcfta-2026", title: "AfCFTA", subtitle: "Regional capacity building" },
      { href: "/contact", title: "Contact", subtitle: "Connect with the archive team" },
    ],
  },
]

function isRouteActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function NavBar() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen])

  const closeAll = () => {
    setOpenMenu(null)
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? "bg-heritage-navy-deep/95 border-heritage-gold/30 backdrop-blur-md shadow-[0_12px_30px_-18px_rgba(5,12,22,0.9)]"
            : "bg-heritage-navy/92 border-heritage-gold/20 backdrop-blur-md"
        }`}
      >
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4 text-heritage-ivory-muted"
        >
          <Link
            href="/"
            className="group flex items-center gap-3 min-w-0 shrink"
            onClick={closeAll}
            aria-label="Prof. Abubakar O. Sulaiman Digital Legacy Archive — Home"
          >
            <div className="w-10 h-10 shrink-0 border border-heritage-gold/60 bg-heritage-navy-light flex items-center justify-center shadow-[inset_0_1px_0_rgba(247,245,239,0.12)] group-hover:border-heritage-gold group-hover:bg-heritage-gold transition-colors duration-200">
              <span className="font-serif text-sm font-semibold tracking-wider text-heritage-gold group-hover:text-heritage-navy transition-colors duration-200">
                AS
              </span>
            </div>
            <div className="min-w-0">
              <span className="block font-serif font-semibold text-heritage-ivory tracking-tight text-sm sm:text-[1.05rem] leading-tight group-hover:text-heritage-gold-soft transition-colors truncate">
                Prof. Abubakar O. Sulaiman
              </span>
              <span className="block text-[10px] text-heritage-gold uppercase tracking-[0.2em] font-semibold mt-0.5 truncate">
                Digital Legacy Archive
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1 text-[13px] font-medium shrink-0">
            <Link
              href="/"
              onClick={closeAll}
              className={`relative px-3.5 py-2.5 tracking-wide transition-colors ${
                pathname === "/"
                  ? "text-heritage-gold"
                  : "text-heritage-ivory/85 hover:text-heritage-gold-soft"
              }`}
            >
              Home
              {pathname === "/" && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3.5 bottom-1 h-px bg-heritage-gold"
                />
              )}
            </Link>

            {menus.map((menu) => {
              const isOpen = openMenu === menu.label
              const isActiveGroup = menu.items.some((item) => isRouteActive(pathname, item.href))
              const menuId = `nav-menu-${menu.label.toLowerCase()}`
              return (
                <div key={menu.label} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : menu.label)}
                    className={`relative px-3.5 py-2.5 flex items-center gap-1.5 tracking-wide transition-colors ${
                      isOpen || isActiveGroup
                        ? "text-heritage-gold"
                        : "text-heritage-ivory/85 hover:text-heritage-gold-soft"
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={menuId}
                  >
                    {menu.label}
                    <FaChevronDown
                      aria-hidden="true"
                      className={`text-[9px] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    {isActiveGroup && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-1 h-px bg-heritage-gold"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      id={menuId}
                      className="absolute left-0 mt-3 w-80 bg-heritage-navy-deep border border-heritage-gold/30 shadow-[0_24px_48px_-16px_rgba(5,12,22,0.92)] py-2"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-heritage-gold/70 via-heritage-gold/25 to-transparent"
                      />
                      {menu.items.map((item) => (
                        <DropdownLink
                          key={item.href}
                          {...item}
                          active={isRouteActive(pathname, item.href)}
                          onClick={closeAll}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="hidden xl:flex items-center shrink-0">
            <Link
              href="/library"
              onClick={closeAll}
              className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-heritage-ivory border border-heritage-gold/55 bg-heritage-navy-light/60 hover:bg-heritage-gold hover:border-heritage-gold hover:text-heritage-navy transition-colors duration-200"
            >
              Explore Vault
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-11 h-11 shrink-0 border border-heritage-gold/40 bg-heritage-navy-light/70 flex items-center justify-center text-heritage-ivory hover:border-heritage-gold hover:text-heritage-gold transition-colors"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </nav>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-heritage-navy-deep border-t border-heritage-gold/25 overflow-y-auto"
        >
          <div className="px-5 py-6 space-y-6 pb-12">
            <Link
              href="/"
              onClick={closeAll}
              className={`block border px-5 py-3.5 text-sm font-semibold transition-colors ${
                pathname === "/"
                  ? "border-heritage-gold bg-heritage-navy-light text-heritage-gold"
                  : "border-heritage-gold/20 bg-heritage-navy text-heritage-ivory hover:border-heritage-gold/50"
              }`}
            >
              Home
            </Link>

            {menus.map((menu) => (
              <div key={menu.label}>
                <p className="text-[11px] uppercase tracking-[0.26em] text-heritage-gold font-semibold mb-2.5 px-1">
                  {menu.label}
                </p>
                <div className="grid gap-1.5 border border-heritage-gold/15 bg-heritage-navy/60 p-1.5">
                  {menu.items.map((item) => (
                    <DropdownLink
                      key={item.href}
                      {...item}
                      active={isRouteActive(pathname, item.href)}
                      onClick={closeAll}
                    />
                  ))}
                </div>
              </div>
            ))}

            <Link
              href="/library"
              onClick={closeAll}
              className="btn-primary w-full text-center"
            >
              Explore Knowledge Vault
            </Link>
          </div>
        </div>
      )}
    </>
  )
}

function DropdownLink({
  href,
  title,
  subtitle,
  active,
  onClick,
}: {
  href: string
  title: string
  subtitle: string
  active: boolean
  onClick?: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block px-5 py-3.5 group transition-colors border-l-2 ${
        active
          ? "border-heritage-gold bg-heritage-navy-light/90"
          : "border-transparent hover:border-heritage-gold/60 hover:bg-heritage-navy-light/60"
      }`}
    >
      <div
        className={`font-semibold text-sm transition-colors ${
          active ? "text-heritage-gold" : "text-heritage-ivory group-hover:text-heritage-gold-soft"
        }`}
      >
        {title}
      </div>
      <div className="text-heritage-ivory-subtle text-[11px] tracking-wide mt-0.5">{subtitle}</div>
    </Link>
  )
}

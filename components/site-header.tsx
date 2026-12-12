"use client"

import { ArrowUpRight, Menu, UserRound, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react"
import { BrandLogo } from "@/components/brand-logo"
import { RollLabel } from "@/components/roll-label"
import { SoundToggle } from "@/components/sound/sound-toggle"
import { BOOK_SPREAD_EVENT } from "@/lib/book-content"
import { scrollToSection } from "@/lib/lenis"

const links = [
  { href: "/#como-trabajamos", label: "Cómo trabajamos" },
  { href: "/#que-hacemos", label: "Qué hacemos" },
  { href: "/#preguntas", label: "Preguntas" },
  { href: "/productos", label: "Productos" },
  { href: "/equipo", label: "Equipo" },
]

// Una página cuenta como activa también en sus subpáginas (/productos/asistente-pedidos → Productos).
function isCurrentPage(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

function getSectionId(href: string) {
  return href.startsWith("/#") ? href.slice(2) : null
}

function canHandleSectionLink(event: MouseEvent<HTMLAnchorElement>) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Al bajar, la barra se encoge a una cápsula flotante (por CSS; en móvil, salvo con el menú abierto).
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 48)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle("menu-open", open)
    return () => document.body.classList.remove("menu-open")
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)")
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }

    closeOnDesktop()
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  // En el home, los enlaces a secciones pasan de página con el mismo scroll
  // que la rueda: sin cortinas ni clones de la sección.
  function handleSectionLinkClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    // El libro atiende en captura los enlaces a sus historias: si ya ha
    // pasado las hojas, aquí sólo queda cerrar el menú.
    if (event.defaultPrevented) {
      setOpen(false)
      return
    }

    const sectionId = getSectionId(href)
    if (!sectionId || pathname !== "/" || !canHandleSectionLink(event)) return

    const section = document.getElementById(sectionId)
    if (!section) return

    event.preventDefault()
    setOpen(false)
    window.history.pushState(null, "", `/#${sectionId}`)
    scrollToSection(section)
  }

  useEffect(() => {
    if (pathname !== "/") return

    const sections = links
      .map((link) => getSectionId(link.href))
      .filter((sectionId): sectionId is string => sectionId !== null)
      .map((sectionId) => document.getElementById(sectionId))
      // Las historias del libro no pasan por el viewport: las anuncia el libro.
      .filter(
        (section): section is HTMLElement =>
          section !== null && !section.closest(".bk"),
      )

    if (sections.length === 0 || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0]

        if (visibleSection) setActiveSection(visibleSection.target.id)
      },
      { rootMargin: "-28% 0px -58%", threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))

    const onSpread = (event: Event) => {
      const id = (event as CustomEvent<string | null>).detail
      if (links.some((link) => getSectionId(link.href) === id)) setActiveSection(id)
      else setActiveSection(null)
    }
    window.addEventListener(BOOK_SPREAD_EVENT, onSpread)

    return () => {
      observer.disconnect()
      window.removeEventListener(BOOK_SPREAD_EVENT, onSpread)
    }
  }, [pathname])

  function handleMenuKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!open) return

    if (event.key === "Escape") {
      event.preventDefault()
      setOpen(false)
      menuButtonRef.current?.focus()
      return
    }

    if (event.key !== "Tab") return

    const focusable = Array.from(
      headerRef.current?.querySelectorAll<HTMLElement>(
        ".menu-button, #mobile-navigation a[href]",
      ) ?? [],
    ).filter((element) => !element.hasAttribute("disabled"))
    const first = focusable[0]
    const last = focusable.at(-1)

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      ref={headerRef}
      onKeyDown={handleMenuKeyDown}
    >
      <Link
        className="wordmark"
        href="/"
        aria-label="Satorus, volver al inicio"
        translate="no"
      >
        <BrandLogo />
      </Link>

      <nav className="desktop-nav" aria-label="Navegación principal">
        {links.map((link) => {
          const sectionId = getSectionId(link.href)
          const isActive = sectionId
            ? sectionId === activeSection
            : isCurrentPage(pathname, link.href)

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "location" : undefined}
              data-active={isActive}
              onClick={(event) => handleSectionLinkClick(event, link.href)}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="header-actions">
        <SoundToggle />

        {/* Área de clientes: enlace normal (no Link), la sirve el VPS a través de un rewrite. */}
        <a
          className="header-clients"
          href="/clientes"
          aria-label="Área de clientes"
          title="Área de clientes"
        >
          <UserRound aria-hidden="true" size={18} strokeWidth={2.2} />
        </a>

        <Link
          className="header-secondary-cta"
          href="/proyectos"
          aria-label="Ver proyectos de Satorus"
        >
          <RollLabel>Ver proyectos</RollLabel>
          <span className="header-cta-icon" aria-hidden="true">
            <ArrowUpRight size={16} strokeWidth={2.4} />
          </span>
        </Link>

        <Link
          className="header-cta"
          href="/#contacto"
          onClick={(event) => handleSectionLinkClick(event, "/#contacto")}
        >
          <RollLabel>Contacto</RollLabel>
          <span className="header-cta-icon" aria-hidden="true">
            <ArrowUpRight size={16} strokeWidth={2.4} />
          </span>
        </Link>
      </div>

      <button
        ref={menuButtonRef}
        className="menu-button"
        type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div
        className="mobile-nav"
        id="mobile-navigation"
        data-open={open}
        inert={!open ? true : undefined}
      >
        <nav aria-label="Navegación móvil" className="mobile-nav-inner">
          <ol className="mobile-nav-list">
            {links.map((link, index) => {
              const sectionId = getSectionId(link.href)
              const isActive = sectionId
                ? sectionId === activeSection
                : isCurrentPage(pathname, link.href)

              return (
                <li key={link.href} style={{ "--i": index } as CSSProperties}>
                  <Link
                    className="mobile-nav-link"
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    data-active={isActive}
                    onClick={(event) => {
                      handleSectionLinkClick(event, link.href)
                      setOpen(false)
                    }}
                  >
                    <span className="mobile-nav-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mobile-nav-label">{link.label}</span>
                    <ArrowUpRight
                      className="mobile-nav-arrow"
                      aria-hidden="true"
                      size={20}
                      strokeWidth={2.4}
                    />
                  </Link>
                </li>
              )
            })}
          </ol>

          <div className="mobile-nav-footer">
            <a
              className="mobile-nav-clients"
              href="/clientes"
              onClick={() => setOpen(false)}
            >
              <UserRound aria-hidden="true" size={17} strokeWidth={2.2} />
              Área de clientes
            </a>
            <div className="mobile-nav-ctas">
              <Link
                className="mobile-nav-cta mobile-nav-cta--ghost"
                href="/proyectos"
                aria-current={pathname === "/proyectos" ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                Ver proyectos
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.4} />
              </Link>
              <Link
                className="mobile-nav-cta mobile-nav-cta--primary"
                href="/#contacto"
                onClick={(event) => {
                  handleSectionLinkClick(event, "/#contacto")
                  setOpen(false)
                }}
              >
                Hablemos
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

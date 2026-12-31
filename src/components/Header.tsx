'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { navGroups, contact } from '@/data/travel'
import { WhatsAppIcon } from './WhatsAppIcon'

export default function Header() {
  const pathname = usePathname()
  const [sheet, setSheet] = useState<string | null>(null)

  useEffect(() => {
    setSheet(null)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = sheet ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [sheet])

  useEffect(() => {
    if (!sheet) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSheet(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sheet])

  const group = navGroups.find((item) => item.label === sheet)

  const isCurrent = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/">
            <img src="/img/logo.png" alt="Fanoble Travels" />
            <span>Fanoble Travels</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <Link href="/" aria-current={isCurrent('/') ? 'page' : undefined}>
              Home
            </Link>
            {navGroups.map((item) => (
              <div className="desktop-group" key={item.label}>
                <Link href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                  {item.label}
                </Link>
                <div className="desktop-menu">
                  {item.items.map((entry) => (
                    <Link href={entry.href} key={entry.href}>
                      {entry.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Link href="/about" aria-current={isCurrent('/about') ? 'page' : undefined}>
              About
            </Link>
            <Link className="button button-small" href="/contact">
              Plan my trip
            </Link>
          </nav>

          <a
            className="header-contact"
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </header>

      <nav className="mobile-tabs mobile-top-actions" aria-label="Mobile navigation">
        <Link href="/">Home</Link>
        {navGroups.slice(0, 3).map((item) => (
          <button type="button" key={item.label} onClick={() => setSheet(item.label)}>
            {item.label}
          </button>
        ))}
        <button type="button" onClick={() => setSheet('More')}>
          More
        </button>
      </nav>

      {sheet && (
        <div className="sheet-backdrop" onClick={() => setSheet(null)}>
          <section
            className="bottom-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={sheet}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet-head">
              <h2>{group ? group.label : 'More'}</h2>
              <button type="button" className="sheet-close" onClick={() => setSheet(null)}>
                Close
              </button>
            </div>

            {group ? (
              <>
                <div className="sheet-links">
                  {group.items.map((entry) => (
                    <Link href={entry.href} key={entry.href}>
                      {entry.label}
                    </Link>
                  ))}
                </div>
                <Link className="button" href={group.href}>
                  View all
                </Link>
              </>
            ) : (
              <div className="sheet-links">
                <Link href="/about">About Fanoble</Link>
                <Link href="/contact">Contact us</Link>
                <a href={`tel:${contact.phone}`}>Call {contact.phone}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`https://wa.me/${contact.whatsapp}`}>WhatsApp</a>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  )
}

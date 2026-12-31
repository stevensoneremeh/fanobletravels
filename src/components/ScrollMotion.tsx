'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Mirrors the reveal selector list in globals.css — every element matched
// here fades and rises into place when it scrolls into view.
const REVEAL_ITEMS = [
  '.home-hero .shell > *',
  '.detail-hero .shell > *',
  '.home-intro > *',
  '.home-cards > article',
  '.country-grid > *',
  '.card-grid > *',
  '.check-list > p',
  '.pill-list > span',
  '.faq-list > .faq',
  '.travel-gallery > figure',
  '.archive-strip-heading > *',
  '.archive-strip-grid > img',
  '.gallery-heading > *',
  '.two-col > div > .eyebrow',
  '.two-col > div > h2',
  '.two-col > p',
  '.intro-grid > div > .eyebrow',
  '.intro-grid > div > h2',
  '.intro-grid > p',
  '.section > .shell > :is(.eyebrow, h2, .subhead, p)',
  '.section > :is(.eyebrow, h2, h1, .subhead, p)',
  '.inquiry-card',
  '.contact-grid > *',
  '.footer-grid > div',
  '.photo-carousel-frame',
  '.legacy-native-section',
  "[id^='subheader'] .col-md-12 > *",
  '.dark-page .col-md-12 > *',
  '.whitepage .big-heading',
  '.whitepage p',
  '#testimony .row > p',
  '#owl-testimonial > .item',
  '#owl-gal > .item',
  '.goldpage > *',
  '.legacy-page-details .wrap-subfooter',
  '.not-found > *',
].join(', ')

const HERO_SELECTOR = ".home-hero, .detail-hero, [id^='subheader']"
const GALLERY_IMAGE_SELECTOR = '.travel-gallery figure img'
const HERO_CHILD_SELECTOR = '.home-hero .shell > *, .detail-hero .shell > *'

const STAGGER_STEP = 80
const STAGGER_MAX_STEPS = 6

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

export default function ScrollMotion() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | null = null
    let heroes: HTMLElement[] = []
    let galleryImages: HTMLElement[] = []
    let items: HTMLElement[] = []
    let frame: number | null = null
    let listening = false

    const revealAll = () => {
      document.querySelectorAll(REVEAL_ITEMS).forEach((node) => node.classList.add('is-inview'))
    }

    const measure = () => {
      const viewport = window.innerHeight

      for (const hero of heroes) {
        const rect = hero.getBoundingClientRect()
        if (rect.bottom < -200 || rect.top > viewport) continue
        const shift = clamp(-rect.top * 0.22, 0, 84)
        hero.style.setProperty('--hero-shift', `${shift.toFixed(1)}px`)
      }

      for (const image of galleryImages) {
        const holder = image.closest('figure')
        if (!holder) continue
        const rect = holder.getBoundingClientRect()
        if (rect.bottom < 0 || rect.top > viewport) continue
        const offset = ((rect.top + rect.height / 2 - viewport / 2) / viewport) * -20
        image.style.setProperty('--img-shift', `${clamp(offset, -14, 14).toFixed(1)}px`)
      }

      document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 10)

      const scrollable = root.scrollHeight - viewport
      const progress = scrollable > 0 ? clamp(window.scrollY / scrollable, 0, 1) : 0
      root.style.setProperty('--scroll-progress', progress.toFixed(4))
    }

    const onScroll = () => {
      if (frame !== null) return
      frame = window.requestAnimationFrame(() => {
        frame = null
        measure()
      })
    }

    const teardown = () => {
      observer?.disconnect()
      observer = null
      if (listening) {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
        listening = false
      }
      if (frame !== null) {
        window.cancelAnimationFrame(frame)
        frame = null
      }
      document.querySelector('.site-header')?.classList.remove('is-scrolled')
      for (const hero of heroes) hero.style.removeProperty('--hero-shift')
      for (const image of galleryImages) image.style.removeProperty('--img-shift')
      for (const item of items) item.style.removeProperty('--rv-delay')
      root.style.removeProperty('--scroll-progress')
    }

    const setup = () => {
      teardown()
      if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
        root.classList.remove('motion-ready')
        revealAll()
        return
      }

      root.classList.add('motion-ready')
      root.dataset.motionBound = 'true'
      heroes = Array.from(document.querySelectorAll<HTMLElement>(HERO_SELECTOR))
      galleryImages = Array.from(document.querySelectorAll<HTMLElement>(GALLERY_IMAGE_SELECTOR))
      items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_ITEMS))

      for (const item of items) {
        const parent = item.parentElement
        if (!parent) continue
        const siblings = Array.from(parent.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement && child.matches(REVEAL_ITEMS),
        )
        const index = siblings.indexOf(item)
        if (index > 0) {
          item.style.setProperty('--rv-delay', `${Math.min(index, STAGGER_MAX_STEPS) * STAGGER_STEP}ms`)
        }
        if (item.matches(HERO_CHILD_SELECTOR)) item.style.setProperty('--rv-y', '34px')
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('is-inview')
            observer?.unobserve(entry.target)
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
      )

      for (const item of items) observer.observe(item)

      listening = true
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      measure()
    }

    setup()
    motionQuery.addEventListener('change', setup)

    return () => {
      motionQuery.removeEventListener('change', setup)
      teardown()
    }
  }, [pathname])

  return <div className="scroll-progress" aria-hidden="true" />
}

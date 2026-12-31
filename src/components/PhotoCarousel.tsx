'use client'

import { useEffect, useState } from 'react'

const slides = [
  { src: '/images-slider/img-slide-11.jpg', alt: 'Horse sculptures outside a landmark destination' },
  { src: '/images-slider/img-slide-1.jpg', alt: 'Aerial view of a destination coastline' },
  { src: '/images-slider/img-slide-2.jpg', alt: 'Pilgrims travelling through a historic destination' },
  { src: '/img/projects-color -turkey/Night-view-Hagia-Sophia-Istanbul.jpg', alt: 'Historic architecture and travel discovery' },
]

const SLIDE_DURATION = 5600

export default function PhotoCarousel() {
  const [active, setActive] = useState(0)
  const [interacting, setInteracting] = useState(false)

  useEffect(() => {
    if (interacting) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setActive((index) => (index + 1) % slides.length), SLIDE_DURATION)
    return () => window.clearInterval(timer)
  }, [interacting])

  return (
    <section
      className="photo-carousel"
      aria-label="Fanoble travel photography"
      data-paused={interacting}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInteracting(false)
      }}
    >
      <div className="photo-carousel-frame">
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            className={index === active ? 'is-active' : ''}
            src={slide.src}
            alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}

        <div className="photo-carousel-caption">
          <span className="eyebrow">The Fanoble way</span>
          <strong>Thoughtful journeys, beautifully arranged.</strong>
        </div>
      </div>

      <div className="photo-carousel-controls" aria-label="Choose featured image">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={slide.src}
            className={index === active ? 'is-active' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show image ${index + 1}`}
            aria-pressed={index === active}
          />
        ))}
      </div>
    </section>
  )
}

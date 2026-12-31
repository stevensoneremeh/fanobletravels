'use client'
import Link from 'next/link'
import { useState } from 'react'
import { type Destination, faqs } from '@/data/travel'
import { TravelGallery } from '@/components/TravelGallery'

const archiveImages = [
  { src: '/images-slider/img-slide-1.jpg', alt: 'Jerusalem old city at dusk' },
  { src: '/images-slider/img-slide-2.jpg', alt: 'St Peter’s Square from above' },
  { src: '/img/curated/acropolis-athens.webp', alt: 'The Acropolis above Athens' },
  { src: '/img/projects-color -turkey/Night-view-Hagia-Sophia-Istanbul.jpg', alt: 'Istanbul at night' },
  { src: '/img/bg-subheaderegypt.jpg', alt: 'Mount Sinai at sunrise' },
  { src: '/img/curated/flight-sunset.webp', alt: 'A flight window at sunset' },
]

export function ArchiveStrip({ label = 'From the Fanoble archive' }: { label?: string }) {
  return (
    <section className="archive-strip shell" aria-label={label}>
      <div className="archive-strip-heading">
        <span className="eyebrow">{label}</span>
        <span>Places worth pausing for</span>
      </div>
      <div className="archive-strip-grid">
        {archiveImages.map((image) => (
          <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
        ))}
      </div>
    </section>
  )
}

export function InquiryCard({ title = 'Tell us where you are going' }: { title?: string }) {
  return (
    <section className="inquiry-card">
      <div>
        <span className="eyebrow">Start with a conversation</span>
        <h2>{title}</h2>
        <p>Your inquiry is not a booking or payment. We will listen, clarify and outline the next step.</p>
      </div>
      <Link className="button button-light" href="/contact">
        Plan my trip
      </Link>
    </section>
  )
}

export function Faqs() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="faq-list">
      {faqs.map((question, index) => {
        const expanded = open === index
        const answer =
          index === 2
            ? 'No. We treat every message as an inquiry. Any costs or booking steps are discussed clearly before you decide.'
            : 'Yes. We can guide you through the relevant documents and practical planning based on your destination and circumstances.'
        return (
          <div className="faq" key={question} data-open={expanded}>
            <button
              type="button"
              id={`faq-button-${index}`}
              aria-expanded={expanded}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setOpen(expanded ? null : index)}
            >
              {question}
              <span aria-hidden="true">{expanded ? '−' : '+'}</span>
            </button>
            <div
              className="faq-panel"
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              inert={!expanded}
            >
              <div>
                <p>{answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function DetailPage({ destination }: { destination: Destination }) {
  return (
    <>
      <section className="detail-hero" style={{ '--hero-image': `url('${destination.image}')` } as React.CSSProperties}>
        <div className="shell">
          <span className="eyebrow">{destination.region}</span>
          <h1>{destination.name}</h1>
          <p>{destination.tagline}</p>
        </div>
      </section>

      <main>
        <section className="section shell intro-grid">
          <div>
            <span className="eyebrow">A considered journey</span>
            <h2>Travel with room for what matters.</h2>
          </div>
          <p>{destination.description}</p>
        </section>

        <section className="section tinted">
          <div className="shell">
            <span className="eyebrow">Key places</span>
            <h2>Highlights to shape your itinerary</h2>
            <div className="card-grid">
              {destination.sites.map((site, index) => (
                <article className="soft-card" key={site}>
                  <span className="card-number">0{index + 1}</span>
                  <h3>{site}</h3>
                  <p>Details confirmed with you during planning.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell two-col">
          <div>
            <span className="eyebrow">How we help</span>
            <h2>From first question to arrival.</h2>
          </div>
          <div className="check-list">
            {['Guidance and itinerary planning', 'Flights and accommodation', 'Visa guidance', 'Arrival support'].map(
              (item) => (
                <p key={item}>✓ {item}</p>
              ),
            )}
          </div>
        </section>

        <TravelGallery destination={destination} />

        <section className="section shell">
          <p className="photo-credit">
            Photography: Fanoble travel archive and credited source imagery. Contact us for image licensing details.
          </p>
          <span className="eyebrow">Questions</span>
          <h2>Before you go</h2>
          <Faqs />
        </section>

        <InquiryCard title={`Begin your ${destination.name} journey`} />
      </main>

    </>
  )
}

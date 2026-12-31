import Link from 'next/link'
import type { CSSProperties } from 'react'
import { pilgrimage } from '@/data/travel'
import PhotoCarousel from '@/components/PhotoCarousel'

const journeys = [
  {
    eyebrow: '01 / Pilgrimage',
    title: 'Walk through places of meaning.',
    copy: 'Israel, Rome, Greece, Turkey, Egypt, Jordan and Fatima.',
    href: '/tours/israel',
    action: 'Explore pilgrimage →',
  },
  {
    eyebrow: '02 / Medical',
    title: 'Care planning with calm.',
    copy: 'Coordinate questions, documents and travel details before you decide.',
    href: '/medical-tourism',
    action: 'Explore medical travel →',
  },
  {
    eyebrow: '03 / Trade fairs',
    title: 'Make the trip count.',
    copy: 'Practical support for international business events and professional fairs.',
    href: '/fairs/china',
    action: 'Explore fairs →',
  },
]

export default function Home() {
  return (
    <main>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="shell">
          <span className="eyebrow">IATA accredited travel support</span>
          <h1 id="home-title">Journeys, well considered.</h1>
          <p>Pilgrimage, medical travel and trade fairs — thoughtfully planned from Lagos to the world.</p>
          <div className="home-actions">
            <Link className="button" href="/contact">
              Plan my trip
            </Link>
            <Link className="button button-ghost" href="#journeys">
              Explore journeys
            </Link>
          </div>
        </div>
      </section>

      <PhotoCarousel />

      <section className="home-intro shell">
        <span className="eyebrow">A trusted starting point</span>
        <h2>Travel can feel expansive without feeling complicated.</h2>
        <p>
          Fanoble Travels helps individuals, families, groups and professionals move forward with practical guidance,
          responsive support and space to make informed decisions.
        </p>
      </section>

      <section className="section tinted" id="journeys">
        <div className="shell">
          <span className="eyebrow">Choose your journey</span>
          <h2>Three ways we help.</h2>
          <div className="home-cards">
            {journeys.map((journey) => (
              <article key={journey.eyebrow}>
                <span className="eyebrow">{journey.eyebrow}</span>
                <h3>{journey.title}</h3>
                <p>{journey.copy}</p>
                <Link href={journey.href}>{journey.action}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <span className="eyebrow">Popular pilgrimage routes</span>
        <h2>Start with a destination.</h2>
        <div className="country-grid">
          {pilgrimage.slice(0, 6).map((destination) => (
            <Link className="country-card" href={`/tours/${destination.slug}`} key={destination.slug}>
              <span className="country-card-media">
                <img
                  src={destination.image}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: destination.slug === 'jordan' ? 'center 62%' : 'center' } as CSSProperties}
                />
              </span>
              <span className="country-card-body">
                <span className="country-card-region">{destination.region}</span>
                <h3>{destination.name}</h3>
                <p>{destination.tagline}</p>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

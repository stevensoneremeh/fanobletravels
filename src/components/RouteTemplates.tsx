import type { CSSProperties } from 'react'
import Link from 'next/link'
import { medicalCountries, specialties, fairs } from '@/data/travel'
import { ArchiveStrip, Faqs, InquiryCard } from './TravelSections'

const countrySlugs = ['india', 'israel', 'turkey', 'dubai', 'uk', 'usa', 'cambodia', 'europe']

export function MedicalPage() {
  return (
    <main>
      <section className="detail-hero medical-hero">
        <div className="shell">
          <span className="eyebrow">Medical tourism</span>
          <h1>Care planning, with calm at every step.</h1>
          <p>
            Fanoble represents hospitals and care networks across India, Israel, Turkey, Dubai, the UK, the USA and
            other destinations.
          </p>
        </div>
      </section>

      <section className="section shell">
        <span className="eyebrow">Destinations</span>
        <h2>Find the right starting point</h2>
        <div className="country-grid">
          {medicalCountries.map((country, index) => (
            <Link href={`/medical-tourism/${countrySlugs[index]}`} className="country-card" key={country}>
              <span>{`0${index + 1}`}</span>
              <h3>{country}</h3>
              <p>Explore care coordination →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section tinted">
        <div className="shell two-col">
          <div>
            <span className="eyebrow">How it works</span>
            <h2>A clear path for your family.</h2>
          </div>
          <div className="check-list">
            {['Inquiry and medical review', 'Hospital matching', 'Travel and visa guidance', 'Arrival support', 'Aftercare planning'].map(
              (step) => (
                <p key={step}>✓ {step}</p>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="section shell">
        <span className="eyebrow">Areas of care</span>
        <h2>Specialties</h2>
        <div className="pill-list">
          {specialties.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <h2 className="subhead">Questions</h2>
        <Faqs />
      </section>

      <ArchiveStrip label="Travel archive / journeys with care" />
      <InquiryCard title="Talk to our medical travel team" />
    </main>
  )
}

export function MedicalCountryPage({ name }: { name: string }) {
  return (
    <main>
      <section className="detail-hero medical-hero">
        <div className="shell">
          <span className="eyebrow">{`Medical tourism / ${name}`}</span>
          <h1>{`Explore care in ${name}.`}</h1>
          <p>We help you prepare questions, documents and travel details before any hospital decision.</p>
        </div>
      </section>

      <section className="section shell">
        <div className="two-col">
          <div>
            <span className="eyebrow">Partner hospitals</span>
            <h2>Information shared with you, not guessed.</h2>
          </div>
          <div className="card-grid">
            {['Partner hospital placeholder', 'Specialist network placeholder', 'Care coordinator placeholder'].map(
              (item) => (
                <article className="soft-card" key={item}>
                  <h3>{item}</h3>
                  <p>Partner details will be added after owner confirmation.</p>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      <InquiryCard title={`Ask about medical travel to ${name}`} />
    </main>
  )
}

export function FairPage({ name }: { name: string }) {
  const fair = fairs.find((item) => item.name.toLowerCase() === name.toLowerCase())
  return (
    <main>
      <section
        className="detail-hero"
        style={{ '--hero-image': `url('${fair?.image || '/img/bg-commerce.jpg'}')` } as CSSProperties}
      >
        <div className="shell">
          <span className="eyebrow">International trade fairs</span>
          <h1>{`${name} fairs.`}</h1>
          <p>Plan a purposeful business trip with practical support before, during and after the fair.</p>
        </div>
      </section>

      <section className="section shell">
        <span className="eyebrow">What we handle</span>
        <h2>Useful support, clearly arranged.</h2>
        <div className="card-grid">
          {['Fair and event research', 'Invitation and visa guidance', 'Flights and accommodation', 'Ground logistics'].map(
            (item) => (
              <article className="soft-card" key={item}>
                <h3>{item}</h3>
                <p>Details confirmed with you during inquiry.</p>
              </article>
            ),
          )}
        </div>
        <h2 className="subhead">Upcoming fairs</h2>
        <div className="country-grid">
          <article className="country-card">
            <span>01</span>
            <h3>Fair listing placeholder</h3>
            <p>Dates and registration details to be confirmed.</p>
          </article>
        </div>
      </section>

      <ArchiveStrip label="Travel archive / business beyond borders" />
      <InquiryCard title={`Plan your ${name} fair visit`} />
    </main>
  )
}

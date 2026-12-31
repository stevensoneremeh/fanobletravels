import Link from 'next/link'
import { contact, navGroups } from '@/data/travel'
import { WhatsAppIcon } from './WhatsAppIcon'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <span className="eyebrow">Fanoble Travels and Tours Nig. Ltd.</span>
          <p>Your journey, well considered.</p>
          <p className="footer-muted">
            IATA accredited travel support for pilgrimage, medical travel and trade fairs.
          </p>
        </div>

        {navGroups.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            {group.items.slice(0, 6).map((entry) => (
              <Link href={entry.href} key={entry.href}>
                {entry.label}
              </Link>
            ))}
          </div>
        ))}

        <div>
          <h3>Contact</h3>
          <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.address}</span>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Fanoble Travels</span>
        <span>
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
        </span>
      </div>

      <a
        className="whatsapp-float"
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Fanoble Travels on WhatsApp"
      >
        <span className="whatsapp-mark" aria-hidden="true">
          <WhatsAppIcon />
        </span>
        <span>Chat on WhatsApp</span>
      </a>
    </footer>
  )
}

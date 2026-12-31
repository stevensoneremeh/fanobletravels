import { getLegacySections, type LegacyContentMode, type LegacyPageKey } from '@/lib/legacy-content'

/** Drops sections that carry no text or media (for example an empty hero band). */
function hasContent(html: string) {
  const text = html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim()
  const media = /<(?:img|picture|svg|video|iframe)\b/i.test(html)
  return text.length > 0 || media
}

export default function LegacyContent({ source, mode = 'main' }: { source: LegacyPageKey; mode?: LegacyContentMode }) {
  const sections = getLegacySections(source, mode).filter(hasContent)
  return (
    <div className={`legacy-native legacy-native-${mode}`}>
      {sections.map((html, index) => (
        <div className="legacy-native-section" key={`${source}-${index}`} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    </div>
  )
}

import type { Destination } from '@/data/travel'

const galleryBySlug: Record<string, string[]> = {
  israel: [
    '/images-slider/img-slide-1.jpg',
    '/img/projects-color/10.jpg',
    '/img/projects-color/Dead-sea.jpg',
  ],
  rome: [
    '/images-slider/img-slide-2.jpg',
    '/img/projects-color -rome/st-peter-square-Jun-26-2022-03-01-13-84-AM.jpg',
    '/img/projects-color -rome/arch-of-titus-Jun-26-2022-03-01-15-13-AM.jpg',
  ],
  jordan: [
    '/img/projects-color -jordan/Mount_Nebo-Religion__Faith-1-1.jpg',
    '/img/projects-color -jordan/Main-Dead Sea.jpg',
    '/img/projects-color -jordan/Jordan_River_by_Bethany_beyond_Jordan,_tb060303268 leprosy.jpg',
  ],
  greece: ['/img/curated/acropolis-athens.webp', '/img/projects-color - greece/10.jpg', '/img/bg-subheadergreece.jpg'],
  turkey: [
    '/img/projects-color -turkey/Night-view-Hagia-Sophia-Istanbul.jpg',
    '/img/projects-color -turkey/Hagia-Sophia-Istanbul.jpg',
    '/img/projects-color -turkey/Cappadocia-region-Turkey.jpg',
  ],
  egypt: ['/img/bg-subheaderegypt.jpg', '/img/projects-color -Egypt/mount sinai.jpg', '/img/projects-color -Egypt/red-sea.jpeg'],
  portugal: ['/img/curated/flight-sunset.webp'],
}

export function TravelGallery({ destination }: { destination: Destination }) {
  const images = galleryBySlug[destination.slug] ?? [destination.image, '/img/curated/flight-sunset.webp']
  const layout = images.length === 1 ? ' travel-gallery--single' : images.length === 2 ? ' travel-gallery--pair' : ''

  return (
    <section className="section gallery-section shell" aria-labelledby="gallery-title">
      <div className="gallery-heading">
        <div>
          <span className="eyebrow">The visual itinerary</span>
          <h2 id="gallery-title">A sense of place before you go.</h2>
        </div>
        <p>Photography from our travel archive, selected to give your planning a more tangible beginning.</p>
      </div>
      <div className={`travel-gallery${layout}`}>
        {images.map((image, index) => (
          <figure className={index === 0 ? 'gallery-feature' : ''} key={image}>
            <img
              src={image}
              alt={`${destination.name} travel view ${index + 1}`}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            <figcaption>{index === 0 ? destination.name : 'Places worth pausing for'}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

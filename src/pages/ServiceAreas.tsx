import { Helmet } from 'react-helmet-async'
import { Phone, MapPin, Clock } from 'lucide-react'

const AREAS = [
  {
    name: 'Lubbock',
    detail: 'Home base. 711 Erskine St. Fastest response times across the city, from Texas Tech to the Strip to the east side.',
    avgResponse: '23 min',
    primary: true,
  },
  {
    name: 'Wolfforth',
    detail: 'Southwest of Lubbock on US-62/82. Frenship area coverage including the Woodrow corridor.',
    avgResponse: '28 min',
    primary: true,
  },
  {
    name: 'Slaton',
    detail: 'Southeast on US-84. Railroad town coverage including the US-84/Post Highway corridor.',
    avgResponse: '32 min',
    primary: false,
  },
  {
    name: 'Levelland',
    detail: 'West on US-385. Hockley County coverage. South Plains College area and the Highway 114 corridor.',
    avgResponse: '38 min',
    primary: false,
  },
  {
    name: 'Plainview',
    detail: 'North on I-27. Hale County coverage. Wayland Baptist area and the I-27 industrial corridor.',
    avgResponse: '42 min',
    primary: false,
  },
  {
    name: 'Brownfield',
    detail: 'Southwest on US-62/385. Terry County coverage including the Tahoka Highway corridor.',
    avgResponse: '45 min',
    primary: false,
  },
  {
    name: 'Post',
    detail: 'Southeast on US-84. Garza County. Post Lake area and the Caprock Escarpment corridor.',
    avgResponse: '40 min',
    primary: false,
  },
  {
    name: 'Littlefield',
    detail: 'Northwest on US-385/84. Lamb County coverage. Agricultural corridor between Lubbock and Muleshoe.',
    avgResponse: '44 min',
    primary: false,
  },
]

const HIGHWAYS = [
  'I-27 (Lubbock to Amarillo, north-south)',
  'US-84 (Lubbock to Post to Snyder, southeast)',
  'US-62/82 (Lubbock to Brownfield, southwest)',
  'US-87 (Lubbock to Lamesa, south)',
  'US-385 (Lubbock to Levelland to Littlefield)',
  'Loop 289 (Lubbock city loop, all quadrants)',
  'Marsha Sharp Freeway / US-62 (east-west through Lubbock)',
]

export default function ServiceAreas() {
  return (
    <>
      <Helmet>
        <title>Service Areas | R P's Heavy Duty Towing, Lubbock TX</title>
        <meta
          name="description"
          content="R P's Heavy Duty Towing serves Lubbock, Wolfforth, Slaton, Levelland, Plainview, Brownfield, Post, and Littlefield. Average response: 23-45 minutes."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Coverage Area</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              THE SOUTH PLAINS.<br />
              ONE DISPATCH RADIUS.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              We cover Lubbock and the surrounding West Texas communities within a 50-mile radius. Response times below are averages based on recent dispatch data.
            </p>
          </div>
        </section>

        {/* Areas grid */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {AREAS.map((area) => (
                <div
                  key={area.name}
                  className={`bg-steel-mid border border-steel-light p-5 transition-all duration-200 hover:translate-y-[-2px] hover:border-l-2 hover:border-l-brass ${
                    area.primary ? 'border-l-2 border-l-brass' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={14} className="text-brass flex-shrink-0" />
                    <h3 className="font-display text-bone text-base font-semibold uppercase">
                      {area.name}
                    </h3>
                  </div>
                  <p className="font-body text-concrete text-xs leading-relaxed mb-3">
                    {area.detail}
                  </p>
                  <div className="flex items-center gap-1.5 font-sans text-brass text-xs uppercase tracking-wider">
                    <Clock size={12} />
                    <span>Avg. {area.avgResponse}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Highway coverage */}
        <section className="bg-steel-mid py-16 border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-2xl sm:text-3xl mb-8">
              HIGHWAY COVERAGE
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HIGHWAYS.map((hwy) => (
                <div key={hwy} className="flex items-center gap-3 border-l-2 border-brass pl-4 py-2">
                  <span className="font-body text-bone text-sm">{hwy}</span>
                </div>
              ))}
            </div>
            <p className="font-body text-concrete text-sm mt-8 leading-relaxed max-w-2xl">
              Interstate and highway breakdowns get priority dispatch. Our trucks carry DOT-compliant lighting, traffic cones, and reflective triangles for safe roadside loading on high-speed corridors.
            </p>
          </div>
        </section>

        {/* Map embed (keyless) */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-2xl sm:text-3xl mb-8">
              FIND US
            </h2>
            <div className="aspect-[16/9] md:aspect-[21/9] bg-steel-mid overflow-hidden border border-steel-light">
              <iframe
                title="R P's Heavy Duty Towing location on Google Maps"
                src="https://maps.google.com/maps?q=711+Erskine+St+Lubbock+TX+79403&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brass py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-semibold uppercase mb-4">
              IN OUR COVERAGE AREA?
            </h2>
            <p className="font-body text-steel-deep/80 text-base mb-8">
              Call the number. We will tell you the nearest truck and estimated arrival time.
            </p>
            <a
              href="tel:+18067656056"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-steel-deep text-bone font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-mid transition-colors"
            >
              <Phone size={14} />
              (806) 765-6056
            </a>
          </div>
        </section>
      </main>
    </>
  )
}

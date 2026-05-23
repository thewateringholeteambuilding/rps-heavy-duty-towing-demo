import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Truck, Users, Award, Clock } from 'lucide-react'

const CREDENTIALS = [
  { icon: Award, label: 'Licensed & Insured', detail: 'Texas DOT motor carrier permit, commercial liability' },
  { icon: Truck, label: 'Heavy Duty Fleet', detail: 'Wrecker, rotator, flatbeds, and service trucks' },
  { icon: Users, label: '194 Google Reviews', detail: '4.0 average rating from real Lubbock customers' },
  { icon: Clock, label: '24/7 Dispatch', detail: 'Real dispatchers, every call, every hour' },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About R P's Heavy Duty Towing | Lubbock TX</title>
        <meta
          name="description"
          content="R P's Heavy Duty Towing operates from 711 Erskine St in Lubbock, TX. Heavy duty and light duty towing fleet, 24/7 dispatch, 194 Google reviews at 4.0 stars."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">About</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              ERSKINE STREET.<br />
              LUBBOCK, TEXAS.
            </h1>
          </div>
        </section>

        {/* Story + photo */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="aspect-[4/5] overflow-hidden bg-steel-mid">
                <img
                  src="https://images.unsplash.com/photo-1760944016562-35f97c8c34e5?auto=format&fit=crop&w=800&q=80"
                  alt="Truck driver standing beside a semi truck"
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="iron-display text-2xl sm:text-3xl mb-6">
                  HEAVY DUTY MEANS<br />
                  HEAVY DUTY.
                </h2>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  R P's Heavy Duty Towing operates from 711 Erskine Street in Lubbock. The yard holds a heavy duty wrecker rated for 50-ton recoveries, flatbeds for passenger vehicles, and service trucks stocked for roadside repairs. The dispatch line is staffed around the clock.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  The fleet handles the full range: loaded 18-wheelers jacknifed on I-27, overturned RVs on US-84, box trucks broken down on Loop 289, and sedans with flat tires on University Avenue. Same crew, same equipment, same response protocol regardless of vehicle size.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed">
                  194 Google reviews at a 4.0 average. The reviews mention response times, driver professionalism, and fair pricing. That feedback comes from real Lubbock drivers, truckers, and fleet managers who called the same number you see on this page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials strip */}
        <section className="bg-steel-mid py-12 border-y border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {CREDENTIALS.map((cred) => (
                <div key={cred.label} className="flex items-start gap-3">
                  <cred.icon size={20} className="text-brass flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-sans text-bone text-sm font-medium block">{cred.label}</span>
                    <span className="font-sans text-concrete text-xs">{cred.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What we handle */}
        <section className="bg-steel-deep py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-[3/2] overflow-hidden bg-steel-mid">
                <img
                  src="https://plus.unsplash.com/premium_photo-1670650045841-5dc105d8c459?auto=format&fit=crop&w=800&q=80"
                  alt="Mechanic working on a truck tire"
                  width={800}
                  height={533}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="iron-display text-2xl sm:text-3xl mb-4">
                  THE FLEET
                </h2>
                <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                  Heavy duty wrecker with integrated rotator for overturned rigs. Multiple flatbeds for light duty work. Service trucks equipped with jump packs, air compressors, fuel cans, and lockout tools. Every truck carries DOT-compliant lighting for safe roadside operations.
                </p>
                <p className="font-body text-concrete text-sm leading-relaxed">
                  When you call, the dispatcher knows which truck is closest and which unit matches the job. A sedan lockout gets a service truck. A jacknifed semi gets the wrecker. The right tool for the job, dispatched in the first call.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* West Texas context */}
        <section className="bg-steel-mid py-16 border-y border-steel-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="iron-display text-2xl sm:text-3xl mb-6">
              WEST TEXAS ROADS
            </h2>
            <p className="font-body text-concrete text-sm leading-relaxed mb-4">
              West Texas means long distances between towns, high winds, extreme heat in summer, and ice storms in winter. The highways carry heavy commercial truck traffic between Dallas, Amarillo, Midland, and El Paso. Breakdowns happen in remote stretches where the next town is 30 miles away.
            </p>
            <p className="font-body text-concrete text-sm leading-relaxed">
              R P's operates from Lubbock because this is the crossroads. I-27, US-84, US-87, US-62, and US-385 all converge here. That positioning means we can reach most of the South Plains within 45 minutes. For calls beyond our standard radius, we quote a flat rate before the truck rolls.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-brass py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-semibold uppercase mb-4">
              QUESTIONS ABOUT THE OPERATION?
            </h2>
            <p className="font-body text-steel-deep/80 text-base mb-8">
              The dispatch line is open 24/7. Ask anything.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+18067656056"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-steel-deep text-bone font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-mid transition-colors"
              >
                <Phone size={14} />
                Call Us
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-steel-deep text-steel-deep font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-deep/10 transition-colors"
              >
                Send a Message <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

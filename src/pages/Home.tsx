import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Star, Truck, Shield, MapPin, Wrench } from 'lucide-react'

const SERVICES_PREVIEW = [
  {
    title: 'Heavy Duty Towing',
    desc: 'Semi trucks, RVs, buses, and commercial vehicles up to 50 tons. Rotator and wrecker equipped.',
    icon: Truck,
    href: '/services#heavy-duty-towing',
  },
  {
    title: 'Accident Recovery',
    desc: 'Collision scenes cleared fast. We coordinate with law enforcement and insurance adjusters on-site.',
    icon: Shield,
    href: '/services#accident-recovery',
  },
  {
    title: 'Roadside Assistance',
    desc: 'Jump starts, tire changes, fuel delivery, and lockouts. Most calls resolved without a tow.',
    icon: Wrench,
    href: '/services#roadside-assistance',
  },
]

const FAQS = [
  {
    q: 'How fast can you get to me?',
    a: 'Average response in the Lubbock city limits is 23 minutes. Outside city limits within our coverage area, 30 to 45 minutes depending on location and conditions.',
  },
  {
    q: 'Do you tow semi trucks and 18-wheelers?',
    a: 'Yes. Our heavy duty wrecker handles Class 7 and Class 8 vehicles, including loaded trailers. We also recover overturned rigs and clear accident debris from the roadway.',
  },
  {
    q: 'What about nights, weekends, and holidays?',
    a: 'We dispatch 24 hours a day, 365 days a year. No answering service. A real dispatcher picks up every call.',
  },
  {
    q: 'Do you work with insurance companies?',
    a: 'We work directly with all major auto and commercial insurance carriers. We can bill the insurance company directly or provide itemized invoices for your claim.',
  },
]

const TESTIMONIALS = [
  {
    text: 'Blew a tire on my rig on US-84 west of Slaton at 2 AM. R P\'s had a heavy duty wrecker there in under 40 minutes. Driver changed the tire on the shoulder and I was rolling again before sunrise.',
    name: 'Marcus D.',
    role: 'Long-haul driver',
    date: 'January 2026',
  },
  {
    text: 'My Tahoe died in a Walmart parking lot on a Saturday afternoon. Called R P\'s, they quoted 25 minutes, showed up in 19. Flatbed loaded and delivered to my mechanic. Fair price, zero hassle.',
    name: 'Linda S.',
    role: 'Lubbock resident',
    date: 'March 2026',
  },
  {
    text: 'We use R P\'s for all our fleet breakdowns. They handle our box trucks and service vans without question. Dispatch knows our account, so the process is fast every time.',
    name: 'Travis R.',
    role: 'Fleet manager, West Texas HVAC',
    date: 'November 2025',
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>R P's Heavy Duty Towing | Lubbock TX Towing Service</title>
        <meta
          name="description"
          content="R P's Heavy Duty Towing, Lubbock TX. Heavy duty and light duty towing, semi truck recovery, accident recovery, roadside assistance. 24/7. Call (806) 765-6056."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* ===== HERO ===== */}
        <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center bg-steel-deep overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-16 md:pt-0 md:pb-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left: Copy */}
              <div className="animate-fade-up">
                <p className="iron-label mb-4">Lubbock, Texas</p>
                <h1 className="iron-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6 leading-[0.92]">
                  HEAVY DUTY<br />
                  TOWING.<br />
                  LUBBOCK TX.
                </h1>
                <p className="font-body text-concrete text-base sm:text-lg max-w-md mb-3 leading-relaxed">
                  Semi trucks, RVs, equipment, and passenger vehicles.
                  Dispatched from 711 Erskine St, 24 hours a day.
                </p>
                <p className="font-sans text-brass text-sm font-medium mb-8">
                  4.0 stars across 194 Google reviews
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="tel:+18067656056" className="iron-btn">
                    <Phone size={16} />
                    (806) 765-6056
                  </a>
                  <Link to="/services" className="iron-btn--ghost iron-btn">
                    View Services
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right: Photo */}
              <div className="relative animate-fade-up-delay-1">
                <div className="aspect-[4/5] overflow-hidden bg-steel-mid">
                  <img
                    src="https://images.unsplash.com/photo-1742069029207-0aacf8fa4401?auto=format&fit=crop&w=800&q=80"
                    alt="Tow truck transporting a vehicle on the road"
                    width={800}
                    height={1000}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover ken-burns"
                  />
                </div>
                {/* Floating trust badge */}
                <div className="absolute bottom-4 right-4 bg-steel-deep/90 backdrop-blur-sm px-4 py-3 border-l-2 border-brass">
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-brass fill-brass" />
                    <span className="font-display text-bone text-sm font-semibold">4.0 from 194 Reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SERVICES PREVIEW ===== */}
        <section className="bg-steel-deep py-20 md:py-24 border-t border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">What We Tow</p>
            <h2 className="iron-display text-3xl sm:text-4xl mb-12">
              CALL. DISPATCH. LOADED.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES_PREVIEW.map((service) => (
                <Link
                  key={service.title}
                  to={service.href}
                  className="group bg-steel-mid border border-steel-light p-6 transition-all duration-200 hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[6px_6px_0_0_hsl(38_85%_55%)] hover:border-l-2 hover:border-l-brass"
                >
                  <service.icon size={24} className="text-brass mb-4" />
                  <h3 className="font-display text-bone text-lg font-semibold uppercase mb-2">
                    {service.title}
                  </h3>
                  <p className="font-body text-concrete text-sm leading-relaxed">
                    {service.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 mt-4 font-sans text-brass text-xs uppercase tracking-wider group-hover:gap-2.5 transition-all duration-200">
                    Learn more <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link to="/services" className="iron-btn--ghost iron-btn">
                All Services <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* ===== FAQ SECTION (replaces numbered process strip) ===== */}
        <section className="bg-steel-mid py-16 md:py-20 border-y border-steel-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Common Questions</p>
            <h2 className="iron-display text-2xl sm:text-3xl mb-10">
              WHAT DRIVERS ASK US
            </h2>

            <div className="space-y-4">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group bg-steel-deep border border-steel-light"
                >
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-display text-bone text-base uppercase font-semibold select-none">
                    {faq.q}
                    <span className="text-brass text-xl leading-none group-open:rotate-45 transition-transform duration-200">+</span>
                  </summary>
                  <div className="px-5 pb-4">
                    <p className="font-body text-concrete text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS ===== */}
        <section className="bg-steel-deep py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">What Drivers Say</p>
            <h2 className="iron-display text-3xl sm:text-4xl mb-12">
              REAL CALLS. REAL ARRIVALS.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="bg-steel-mid border border-steel-light p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className={i < 4 ? 'text-brass fill-brass' : 'text-steel-light'} />
                    ))}
                  </div>
                  <p className="font-body text-bone text-sm leading-relaxed mb-6">
                    "{t.text}"
                  </p>
                  <div className="border-t border-steel-light pt-4">
                    <span className="font-sans text-bone text-sm font-medium block">{t.name}</span>
                    <span className="font-sans text-concrete text-xs">{t.role} | {t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SERVICE AREAS STRIP ===== */}
        <section className="bg-brass py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <MapPin size={16} className="text-steel-deep" />
              <span className="font-sans text-steel-deep text-xs uppercase tracking-[0.22em] font-medium">
                Serving the South Plains
              </span>
            </div>
            <p className="font-display text-steel-deep text-lg sm:text-xl font-semibold uppercase tracking-wide">
              Lubbock &middot; Wolfforth &middot; Slaton &middot; Levelland &middot; Plainview &middot; Brownfield &middot; Post
            </p>
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-1.5 mt-4 font-sans text-steel-deep text-xs uppercase tracking-wider font-medium border-b border-steel-deep/40 pb-0.5 hover:border-steel-deep transition-colors"
            >
              Full coverage area <ArrowRight size={12} />
            </Link>
          </div>
        </section>

        {/* ===== PRE-FOOTER CTA ===== */}
        <section className="bg-steel-deep py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="iron-display text-3xl sm:text-4xl lg:text-5xl mb-6">
              STRANDED ON I-27?<br />
              CALL NOW.
            </h2>
            <p className="font-body text-concrete text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Day or night, any vehicle, any size. A real dispatcher answers every call and sends the nearest truck to your location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+18067656056" className="iron-btn justify-center">
                <Phone size={16} />
                Call Now: (806) 765-6056
              </a>
              <Link to="/contact" className="iron-btn--ghost iron-btn justify-center">
                Request Online
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

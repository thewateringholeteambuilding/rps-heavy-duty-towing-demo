import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Truck, Wrench, Shield, AlertTriangle, MapPin, Package } from 'lucide-react'

const SERVICES = [
  {
    id: 'heavy-duty-towing',
    icon: Truck,
    title: 'Heavy Duty Towing',
    subtitle: 'Semis, buses, RVs, and commercial rigs.',
    description: 'Our heavy duty wrecker handles Class 7 and Class 8 vehicles up to 50 tons. Loaded or empty trailers, buses, RVs, and oversized equipment. Integrated rotator for overturned rigs, winch-out capability for stuck vehicles, and a boom crane for container work. We clear the scene, secure the load, and transport to the destination you specify.',
    idealFor: 'Trucking companies, fleet operators, RV owners, insurance adjusters',
    photo: 'https://images.unsplash.com/photo-1742069028875-93c524b6fa95?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'White tow truck parked and ready for heavy duty towing',
  },
  {
    id: 'light-duty-towing',
    icon: Shield,
    title: 'Light Duty Towing',
    subtitle: 'Cars, pickups, and SUVs on the flatbed.',
    description: 'Flatbed towing for passenger vehicles. Your car rides on the bed with eight-point tie-downs. No dragging, no dolly, no transmission risk. We tow sedans, pickups, SUVs, motorcycles, and lowered vehicles. Hydraulic bed lowers to ground level for easy loading.',
    idealFor: 'Commuters, families, dealerships, body shops',
    photo: 'https://images.unsplash.com/photo-1742069029212-60e03b0e938d?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck parked on the street ready for light duty towing',
  },
  {
    id: 'roadside-assistance',
    icon: Wrench,
    title: 'Roadside Assistance',
    subtitle: 'Fixed on the spot. No tow needed.',
    description: 'Dead battery, flat tire, empty tank, locked keys. Our trucks carry jump packs, air compressors, fuel cans, coolant, and professional lockout tools. Most roadside calls are resolved on-site in under 25 minutes without needing a tow.',
    idealFor: 'Commuters, road trippers, fleet vehicles',
    photo: 'https://images.unsplash.com/photo-1742069028920-c2acf52aaa9e?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck ready for roadside emergency assistance',
  },
  {
    id: 'accident-recovery',
    icon: AlertTriangle,
    title: 'Accident Recovery',
    subtitle: 'Scene cleared. Evidence preserved.',
    description: 'We respond to accident calls from law enforcement, insurance adjusters, and drivers. On-scene debris removal, fluid containment, and vehicle transport to the body shop or impound lot of your choice. We photograph all damage before loading for insurance documentation.',
    idealFor: 'Insurance claims, police department referrals, collision scenes',
    photo: 'https://images.unsplash.com/photo-1742069028629-790f9d5b014b?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck from DOT prepared for accident recovery',
  },
  {
    id: 'equipment-hauling',
    icon: Package,
    title: 'Equipment Hauling',
    subtitle: 'Generators, skid steers, and heavy iron.',
    description: 'Construction equipment, agricultural machinery, generators, and industrial components. We haul from job site to job site, dealer to ranch, or anywhere in West Texas. Flatbed and lowboy options available. Permits handled for oversized loads within state regulations.',
    idealFor: 'Contractors, farmers, ranchers, industrial operators',
    photo: 'https://plus.unsplash.com/premium_photo-1670650045841-5dc105d8c459?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Mechanic working on heavy equipment tire',
  },
  {
    id: 'long-distance-towing',
    icon: MapPin,
    title: 'Long Distance Towing',
    subtitle: 'Dallas. Amarillo. Midland. Anywhere between.',
    description: 'Vehicle or equipment transport beyond Lubbock County. We run long-distance hauls across Texas, into New Mexico, Oklahoma, and beyond. Flat-rate pricing quoted before the truck moves. No mileage surprises, no hidden fees.',
    idealFor: 'Relocations, dealer transfers, out-of-state purchases, snowbird moves',
    photo: 'https://images.unsplash.com/photo-1742069029207-0aacf8fa4401?auto=format&fit=crop&w=600&q=80',
    photoAlt: 'Tow truck on the highway for long-distance towing',
  },
]

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Towing Services | R P's Heavy Duty Towing, Lubbock TX</title>
        <meta
          name="description"
          content="Heavy duty towing, light duty towing, roadside assistance, accident recovery, equipment hauling, and long distance towing in Lubbock, Texas."
        />
      </Helmet>

      <main id="main" tabIndex={-1}>
        {/* Page header */}
        <section className="bg-steel-deep pt-28 pb-16 md:pt-32 md:pb-20 border-b border-steel-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="iron-label mb-3">Our Services</p>
            <h1 className="iron-display text-4xl sm:text-5xl mb-4">
              HEAVY RIGS TO HONDAS.<br />
              WE TOW ALL OF IT.
            </h1>
            <p className="font-body text-concrete text-base sm:text-lg max-w-2xl leading-relaxed">
              Six core services covering everything from loaded 18-wheelers to locked-out sedans. Every truck carries the tools for roadside fixes. Every driver knows the West Texas roads.
            </p>
          </div>
        </section>

        {/* Quick nav strip */}
        <div className="bg-steel-mid border-b border-steel-light sticky top-16 md:top-20 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {SERVICES.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="font-sans text-xs uppercase tracking-wider text-concrete hover:text-brass border border-steel-light hover:border-brass px-3 py-1.5 transition-colors duration-200 whitespace-nowrap"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Service sections */}
        <div className="bg-steel-deep">
          {SERVICES.map((service, i) => (
            <section
              key={service.id}
              id={service.id}
              className="border-b border-steel-light scroll-mt-32"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
                  i % 2 === 1 ? 'md:[direction:rtl]' : ''
                }`}>
                  {/* Photo */}
                  <div className={i % 2 === 1 ? 'md:[direction:ltr]' : ''}>
                    <div className="aspect-[3/2] overflow-hidden bg-steel-mid">
                      <img
                        src={service.photo}
                        alt={service.photoAlt}
                        width={600}
                        height={400}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Copy */}
                  <div className={i % 2 === 1 ? 'md:[direction:ltr]' : ''}>
                    <service.icon size={28} className="text-brass mb-4" />
                    <h2 className="font-display text-bone text-2xl sm:text-3xl font-semibold uppercase mb-2">
                      {service.title}
                    </h2>
                    <p className="font-display text-brass text-sm uppercase tracking-wide mb-4">
                      {service.subtitle}
                    </p>
                    <p className="font-body text-concrete text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <p className="font-sans text-xs text-concrete/80 uppercase tracking-wider">
                      <span className="text-brass font-medium">Ideal for:</span> {service.idealFor}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* CTA */}
        <section className="bg-brass py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-steel-deep text-3xl sm:text-4xl font-semibold uppercase mb-4">
              NEED A TOW RIGHT NOW?
            </h2>
            <p className="font-body text-steel-deep/80 text-base mb-8 max-w-xl mx-auto">
              One call, one dispatch. We answer the phone and send the nearest available truck.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+18067656056"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-steel-deep text-bone font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-mid transition-colors"
              >
                <Phone size={14} />
                (806) 765-6056
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-steel-deep text-steel-deep font-sans font-semibold text-xs uppercase tracking-wider hover:bg-steel-deep/10 transition-colors"
              >
                Request Online <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

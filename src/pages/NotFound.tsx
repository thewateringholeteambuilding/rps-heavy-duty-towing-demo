import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft, Phone } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | R P's Heavy Duty Towing</title>
        <meta name="description" content="This page does not exist. Return to the R P's Heavy Duty Towing homepage or call (806) 765-6056." />
      </Helmet>

      <main id="main" tabIndex={-1} className="bg-steel-deep min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <span className="font-display text-brass text-7xl font-bold block mb-4">404</span>
          <h1 className="iron-display text-2xl sm:text-3xl mb-4">
            WRONG TURN.
          </h1>
          <p className="font-body text-concrete text-sm mb-8 leading-relaxed">
            This page does not exist. If you need a tow, call us directly. If you are looking for something else, head back to the homepage.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="iron-btn justify-center">
              <ArrowLeft size={14} />
              Back to Home
            </Link>
            <a href="tel:+18067656056" className="iron-btn--ghost iron-btn justify-center">
              <Phone size={14} />
              (806) 765-6056
            </a>
          </div>
        </div>
      </main>
    </>
  )
}

import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="landing container-fluid px-4 px-md-5 py-4 min-vh-100 d-flex flex-column">
      <div className="landing-nav d-flex align-items-center justify-content-between mb-5">
        <span className="landing-logo-ring" aria-hidden="true"></span>

        <div className="landing-auth-links d-flex gap-2">
          <Link to="/login" className="btn btn-outline-dark btn-sm">
            Sign In
          </Link>
          <Link
            to="/login"
            state={{ mode: 'signup' }}
            className="btn btn-light btn-sm"
          >
            Sign Up
          </Link>
        </div>
      </div>

      <div className="landing-grid row flex-grow-1 align-items-center g-5">
        <div className="landing-copy col-12 col-lg-6">
          <p className="landing-eyebrow font-mono text-uppercase small text-primary mb-3" style={{ letterSpacing: '0.08em' }}>3D-ready essentials</p>

          <h1 className="landing-title text-uppercase mb-4" style={{ fontSize: 'clamp(48px, 7vw, 84px)', lineHeight: 0.98 }}>
            LET'S GET
            <br />
            DRESSED<span className="landing-title-dot">.</span>
          </h1>

          <div className="landing-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Now
            </Link>
          </div>
        </div>

        <div className="landing-visual col-12 col-lg-6 d-flex align-items-center justify-content-center" aria-hidden="true" style={{ minHeight: '320px' }}>
          <div className="landing-tee-shadow"></div>
          <svg
            className="landing-tee"
            viewBox="0 0 360 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: 'min(100%, 360px)', height: 'auto' }}
          >
            <path
              d="M120 40 L40 80 L20 150 L60 165 L75 130 L75 380 Q75 395 90 395 L270 395 Q285 395 285 380 L285 130 L300 165 L340 150 L320 80 L240 40 Q230 62 180 62 Q130 62 120 40Z"
              fill="#201a15"
            />
            <path
              d="M120 40 L40 80 L20 150 L60 165 L75 130 L75 380 Q75 395 90 395 L270 395 Q285 395 285 380 L285 130 L300 165 L340 150 L320 80 L240 40 Q230 62 180 62 Q130 62 120 40Z"
              stroke="#3a322b"
              strokeWidth="1.5"
            />
            <circle cx="180" cy="230" r="46" fill="url(#ringGradient)" />
            <circle cx="180" cy="230" r="46" fill="none" stroke="#f3e9da" strokeWidth="10" />
            <circle cx="180" cy="230" r="20" fill="#201a15" />
            <defs>
              <linearGradient id="ringGradient" x1="134" y1="184" x2="226" y2="276">
                <stop offset="0" stopColor="#c94a3a" />
                <stop offset="1" stopColor="#8f2c1f" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  )
}

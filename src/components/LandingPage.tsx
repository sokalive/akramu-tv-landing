import { useState } from 'react'
import { APP_INFO, FAQ_ITEMS, FEATURES, PLAY_STORE_URL, SCREENSHOTS } from '../constants'
import './LandingPage.css'

function StarRating({ rating }: { rating: number }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    const fill = Math.min(Math.max(rating - i + 1, 0), 1)
    stars.push(
      <span key={i} className="star" aria-hidden="true">
        <span className="star-bg">★</span>
        <span className="star-fill" style={{ width: `${fill * 100}%` }}>
          ★
        </span>
      </span>,
    )
  }
  return (
    <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
      {stars}
    </div>
  )
}

function ScreenshotsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  const goTo = (index: number) => {
    setActiveIndex((index + SCREENSHOTS.length) % SCREENSHOTS.length)
  }

  return (
    <section className="screenshots-section" aria-labelledby="screenshots-heading">
      <h2 id="screenshots-heading">Screenshots</h2>
      <div className="carousel">
        <button
          type="button"
          className="carousel-btn carousel-btn--prev"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous screenshot"
        >
          ‹
        </button>
        <div className="carousel-track-container">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {SCREENSHOTS.map((shot) => (
              <div key={shot.id} className="carousel-slide">
                <div
                  className="screenshot-placeholder"
                  style={{ background: `linear-gradient(135deg, ${shot.color} 0%, ${shot.color}99 100%)` }}
                >
                  <div className="screenshot-ui">
                    <div className="screenshot-bar" />
                    <div className="screenshot-content">
                      <span className="screenshot-icon">📺</span>
                      <span className="screenshot-label">{shot.label}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="carousel-btn carousel-btn--next"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next screenshot"
        >
          ›
        </button>
      </div>
      <div className="carousel-dots" role="tablist" aria-label="Screenshot navigation">
        {SCREENSHOTS.map((shot, index) => (
          <button
            key={shot.id}
            type="button"
            role="tab"
            className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
            aria-selected={index === activeIndex}
            aria-label={`Screenshot ${index + 1}: ${shot.label}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently Asked Questions</h2>
      <div className="faq-list">
        {FAQ_ITEMS.map((item, index) => (
          <div key={item.question} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {item.question}
              <span className="faq-chevron" aria-hidden="true">
                ▼
              </span>
            </button>
            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export function LandingPage() {
  return (
    <div className="landing-page">
      <header className="site-header">
        <div className="container header-inner">
          <div className="header-brand">
            <img src="/logo.svg" alt="Akramu TV logo" className="header-logo" width={40} height={40} />
            <span className="header-name">{APP_INFO.name}</span>
          </div>
          <a href={PLAY_STORE_URL} className="btn-download btn-download--header" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            Install
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-app-icon">
              <img src="/logo.svg" alt="" width={120} height={120} />
            </div>
            <div className="hero-details">
              <p className="hero-developer">{APP_INFO.developer}</p>
              <h1 className="hero-title">{APP_INFO.name}</h1>
              <p className="hero-category">{APP_INFO.category}</p>
              <p className="hero-tagline">{APP_INFO.tagline}</p>

              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-value">
                    {APP_INFO.rating}
                    <StarRating rating={APP_INFO.rating} />
                  </div>
                  <div className="stat-label">{APP_INFO.ratingCount} reviews</div>
                </div>
                <div className="stat-divider" aria-hidden="true" />
                <div className="stat">
                  <div className="stat-value">{APP_INFO.downloads}</div>
                  <div className="stat-label">Downloads</div>
                </div>
                <div className="stat-divider" aria-hidden="true" />
                <div className="stat">
                  <div className="stat-value">
                    <span className="age-badge">{APP_INFO.ageRating}</span>
                  </div>
                  <div className="stat-label">Rated for</div>
                </div>
              </div>

              <a
                href={PLAY_STORE_URL}
                className="btn-download btn-download--hero"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <path fill="currentColor" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                Get it on Google Play
              </a>
            </div>
          </div>
        </section>

        <div className="container main-content">
          <ScreenshotsCarousel />

          <section className="about-section" aria-labelledby="about-heading">
            <h2 id="about-heading">About this app</h2>
            <p>{APP_INFO.description}</p>
          </section>

          <section className="features-section" aria-labelledby="features-heading">
            <h2 id="features-heading">Features</h2>
            <div className="features-grid">
              {FEATURES.map((feature) => (
                <article key={feature.title} className="feature-card">
                  <span className="feature-icon" aria-hidden="true">
                    {feature.icon}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </section>

          <FAQSection />

          <section className="cta-section" aria-labelledby="cta-heading">
            <h2 id="cta-heading">Ready to start watching?</h2>
            <p>Download Akramu TV now and enjoy unlimited entertainment on your Android device.</p>
            <a
              href={PLAY_STORE_URL}
              className="btn-download btn-download--cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path fill="currentColor" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              Download on Google Play
            </a>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/logo.svg" alt="" width={32} height={32} />
            <span>{APP_INFO.name}</span>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} {APP_INFO.developer}. All rights reserved.
          </p>
          <a href={PLAY_STORE_URL} className="footer-link" target="_blank" rel="noopener noreferrer">
            View on Google Play
          </a>
        </div>
      </footer>
    </div>
  )
}

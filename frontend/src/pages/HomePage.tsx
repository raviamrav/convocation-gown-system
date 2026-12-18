import { Link } from "react-router-dom";
import "./HomePage.css";

const collectionCards = [
  {
    name: "Academic Gowns",
    description: "Explore available gown styles",
    image: "/images/academic-gown.jpg",
    to: "/gowns",
  },
  {
    name: "Mortarboards & Hoods",
    description: "Complete your graduation look",
    image: "/images/graduation-caps.jpg",
    to: "/gowns",
  },
  {
    name: "Graduation Packages",
    description: "Everything for your ceremony",
    image: "/images/graduates-together.jpg",
    to: "/order",
  },
  {
    name: "University Packages",
    description: "Rental support for institutions",
    image: "/images/campus-graduates.jpg",
    to: "/contact",
  },
];

function HomePage() {
  return (
    <main className="convocation-home">
      <section className="convocation-hero" aria-labelledby="home-title">
        <div className="convocation-hero__image">
          <img
            src="/images/graduation-caps.jpg"
            alt="Graduates celebrating their achievement"
            fetchPriority="high"
          />
        </div>

        <div className="convocation-hero__content">
          <span className="convocation-eyebrow">
            <span className="convocation-eyebrow__line" />
            Celebrate your success
          </span>
          <h1 id="home-title">
            Your big moment.
            <br />
            <span>Our gowns.</span>
          </h1>
          <p>
            Make your graduation day memorable with academic gowns and
            accessories for your special ceremony.
          </p>
          <div className="convocation-hero__actions">
            <Link to="/gowns" className="convocation-button convocation-button--gold">
              Explore our collection <span aria-hidden="true">→</span>
            </Link>
            <Link to="/order" className="convocation-hero__text-link">
              How it works <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="convocation-hero__signature" aria-hidden="true">
          A day to remember
        </div>
      </section>

      <section className="convocation-benefits" aria-label="Our service benefits">
        <div className="convocation-benefit">
          <span className="convocation-benefit__icon" aria-hidden="true">✦</span>
          <span><strong>Quality attire</strong><small>For your special day</small></span>
        </div>
        <div className="convocation-benefit">
          <span className="convocation-benefit__icon" aria-hidden="true">✓</span>
          <span><strong>Simple ordering</strong><small>Convenient online requests</small></span>
        </div>
        <div className="convocation-benefit">
          <span className="convocation-benefit__icon" aria-hidden="true">⌂</span>
          <span><strong>University support</strong><small>For groups and institutions</small></span>
        </div>
        <div className="convocation-benefit">
          <span className="convocation-benefit__icon" aria-hidden="true">♡</span>
          <span><strong>Personal service</strong><small>Here to help you prepare</small></span>
        </div>
      </section>

      <section className="convocation-collection" id="collection">
        <div className="convocation-section-heading">
          <span className="convocation-eyebrow">Find your perfect look</span>
          <h2>Made for the moment</h2>
          <p>Explore the essentials for a graduation day worth celebrating.</p>
        </div>

        <div className="convocation-collection__grid">
          {collectionCards.map((card, index) => (
            <Link
              to={card.to}
              className="convocation-card"
              key={card.name}
            >
              <span className="convocation-card__number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="convocation-card__image">
                <img src={card.image} alt="" loading="lazy" />
              </span>
              <span className="convocation-card__body">
                <span>
                  <strong>{card.name}</strong>
                  <small>{card.description}</small>
                </span>
                <span className="convocation-card__arrow" aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="convocation-collection__footer">
          <span>Ready to find what you need?</span>
          <Link to="/gowns" className="convocation-inline-link">
            View all gowns <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="convocation-process">
        <div className="convocation-process__intro">
          <span className="convocation-eyebrow">A simple way to get ready</span>
          <h2>Three steps to graduation day.</h2>
          <p>Browse, choose what you need and send your rental request online.</p>
          <Link to="/order" className="convocation-button convocation-button--light">
            Start your order <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="convocation-process__steps">
          <article>
            <span className="convocation-step-number">01</span>
            <h3>Explore</h3>
            <p>Browse the available gowns and accessories.</p>
          </article>
          <article>
            <span className="convocation-step-number">02</span>
            <h3>Choose</h3>
            <p>Select the styles and quantities you need.</p>
          </article>
          <article>
            <span className="convocation-step-number">03</span>
            <h3>Request</h3>
            <p>Share your details and ceremony date.</p>
          </article>
        </div>
      </section>

      <section className="convocation-contact">
        <div>
          <span className="convocation-eyebrow">Let’s make it memorable</span>
          <h2>Your graduation deserves to feel special.</h2>
        </div>
        <Link to="/contact" className="convocation-button convocation-button--burgundy">
          Get in touch <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}

export default HomePage;

import { Link } from "react-router-dom";
import blueGown from "../assets/images/men-blue.png";
import redGown from "../assets/images/black_red.png";
import silverGown from "../assets/images/black_silver.png";
import yellowGown from "../assets/images/black_yellow.png";
import "./HomePageNavy.css";

const collectionCards = [
  { name: "Navy detail", image: blueGown },
  { name: "Red detail", image: redGown },
  { name: "Gold detail", image: yellowGown },
];

function HomePageNavy() {
  return (
    <div className="home-page navy-home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <span className="site-eyebrow">Convocation gown rentals</span>
          <h1>Make every graduation moment memorable.</h1>
          <p>
            Find academic gowns for your ceremony and place your rental order
            online.
          </p>
          <div className="home-hero__actions">
            <Link to="/gowns" className="site-button">
              Explore gowns <span aria-hidden="true">→</span>
            </Link>
            <Link to="/order" className="site-text-link">
              How it works
            </Link>
          </div>
        </div>

        <div className="home-hero__art" aria-label="Graduation gown illustrations">
          <span className="home-hero__sun" aria-hidden="true" />
          <img
            className="home-hero__figure home-hero__figure--left"
            src={redGown}
            alt=""
          />
          <img
            className="home-hero__figure home-hero__figure--main"
            src={blueGown}
            alt=""
          />
          <img
            className="home-hero__figure home-hero__figure--right"
            src={silverGown}
            alt=""
          />
          <span className="home-hero__caption">Academic attire</span>
        </div>
      </section>

      <nav className="home-shortcuts" aria-label="Explore the site">
        <Link to="/gowns">
          <span className="home-shortcuts__icon" aria-hidden="true">01</span>
          <span>Browse gown styles</span>
          <span className="home-shortcuts__arrow" aria-hidden="true">↗</span>
        </Link>
        <Link to="/order">
          <span className="home-shortcuts__icon" aria-hidden="true">02</span>
          <span>Place an order</span>
          <span className="home-shortcuts__arrow" aria-hidden="true">↗</span>
        </Link>
        <Link to="/contact">
          <span className="home-shortcuts__icon" aria-hidden="true">03</span>
          <span>Get in touch</span>
          <span className="home-shortcuts__arrow" aria-hidden="true">↗</span>
        </Link>
      </nav>

      <section className="home-collection" id="collection">
        <div className="home-section-heading">
          <div>
            <span className="site-eyebrow">Browse the collection</span>
            <h2>Find your graduation look</h2>
          </div>
          <Link to="/gowns" className="site-text-link">
            View all gowns <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-collection__grid">
          {collectionCards.map((card) => (
            <Link
              to="/gowns"
              className="home-collection-card"
              key={card.name}
            >
              <span className="home-collection-card__image">
                <img src={card.image} alt="" loading="lazy" />
              </span>
              <span className="home-collection-card__label">
                <span>{card.name}</span>
                <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-process">
        <div className="home-section-heading">
          <div>
            <span className="site-eyebrow">A simple process</span>
            <h2>From browsing to order</h2>
          </div>
          <p>Choose your gown, add it to your order, and send your details.</p>
        </div>
        <div className="home-process__steps">
          <article>
            <span>01</span>
            <h3>Browse</h3>
            <p>Explore the available gowns and their details.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Choose</h3>
            <p>Add the gown styles and quantities you need.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Submit</h3>
            <p>Enter your contact details and convocation date.</p>
          </article>
        </div>
        <Link to="/order" className="site-button site-button--outline">
          Start an order <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}

export default HomePageNavy;

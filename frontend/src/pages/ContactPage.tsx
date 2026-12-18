function ContactPage() {
  return (
    <div className="public-page contact-page">
      <header className="public-page__intro">
        <span className="site-eyebrow">Contact</span>
        <h1>Let’s get in touch</h1>
      </header>

      <section className="contact-card">
        <div>
          <h2 className="public-page__section-title">Questions or feedback?</h2>
          <p>
            Have questions or feedback? I’d love to hear from you. Send me an
            email and I’ll get back to you.
          </p>
        </div>
        <div className="contact-card__details">
          <span>Email</span>
          <a href="mailto:raviamrav@yahoo.com">raviamrav@yahoo.com</a>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="page-header">
        <p className="eyebrow">About Us</p>
        <h1>Where passion becomes profession.</h1>
        <p>
          SOWTHAS Fashion Academy is more than a fashion and tailoring institute. It is a place where
          passion is transformed into skill, confidence, and successful careers.
        </p>
      </div>
      <div className="split-layout">
        <article className="content-block">
          <h2>Our Story</h2>
          <p>
            Founded by Mrs. Sandhya, SOWTHAS Fashion Academy grew from a lifelong love for tailoring
            and fashion designing. Her dedication to perfect fitting, thoughtful pattern making, and
            quality craftsmanship earned her trust and appreciation from many satisfied customers.
          </p>
          <p>
            Inspired by their encouragement, she chose to share her knowledge with women who wanted to
            build valuable skills and independent careers.
          </p>
        </article>

        <article className="content-block">
          <h2>Our Mission</h2>
          <p>
            We believe that anyone can learn tailoring with the right guidance. Our methods make pattern
            making and garment construction easy to understand, even for complete beginners.
          </p>
          <p>
            At SOWTHAS, we focus on hands-on learning, professional techniques, and individual coaching
            so every student gains confidence and practical expertise.
          </p>
        </article>
      </div>

      <div className="split-layout" style={{ marginTop: 18 }}>
        <div className="founder-block">
          <img src="/src/assets/founder.jpeg" alt="Founder" className="founder-photo" />
          <div>
            <h3>Mrs. Sandhya</h3>
            <p>Founder & Lead Instructor — 25+ years of tailoring and teaching experience.</p>
          </div>
        </div>

        <aside>
          <div className="content-block">
            <h3>Studio & Workshops</h3>
            <p>We run small batch workshops with hands-on coaching, pattern analysis, and live fittings.</p>
          </div>
        </aside>
      </div>

      <div className="page-section">
        <div className="page-header">
          <p className="eyebrow">Studio moments</p>
          <h2>Our classroom in action</h2>
        </div>

        <div className="gallery-grid">
          <article className="gallery-card"><div className="gallery-visual"><img src="/src/assets/image3.jpeg" alt="classroom"/></div></article>
          <article className="gallery-card"><div className="gallery-visual"><img src="/src/assets/image5.jpeg" alt="students"/></div></article>
          <article className="gallery-card"><div className="gallery-visual"><img src="/src/assets/image6.jpeg" alt="workshop"/></div></article>
        </div>
      </div>

      <div className="quote-card" style={{ marginTop: 20 }}>
        <h3>“We don’t just teach tailoring—we help create confident professionals, successful entrepreneurs, and brighter futures.”</h3>
      </div>
    </section>
  )
}

import heroImg from '../assets/fashion-hero.jpg'
import founderImg from '../assets/founder.jpeg'
import gradImg from '../assets/group-graduation.jpg'
import patternImg from '../assets/pattern-drafting-class.jpg'
import proudImg from '../assets/proud-graduate.jpg'

export default function HomePage() {
  return (
    <>
      <header className="home-hero simple">
        <div className="hero-decor">
          <div className="blob blob-a"></div>
          <div className="blob blob-b"></div>
          <div className="blob blob-c"></div>
        </div>
        <div className="container">
          <div className="hero-row">
            <div className="hero-text-block">
              <p className="eyebrow">SOWTHAS Fashion Academy</p>
              <h1>Practical tailoring & fashion courses that build careers</h1>
              <p className="lead">Learn stitching, pattern making, and garment construction from day one.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="/courses">View Programs</a>
                <a className="btn btn-secondary" href="/contact">Get In Touch</a>
              </div>
            </div>
            <div className="hero-image-block">
              <img src={heroImg} alt="Students in class" />
            </div>
          </div>
        </div>
      </header>

      <section className="page-section programs container">
        <p className="eyebrow">Programs</p>
        <h2>Our Courses</h2>
        <div className="program-grid">
          <article className="program-card">
            <img src={patternImg} alt="Pattern drafting" />
            <h3>Pattern Making</h3>
            <p>Learn measurements, drafting, and accurate pattern development.</p>
          </article>
          <article className="program-card">
            <img src={gradImg} alt="Tailoring class" />
            <h3>Tailoring Essentials</h3>
            <p>Practical stitching, finishing, and fitting for real garments.</p>
          </article>
          <article className="program-card">
            <img src={proudImg} alt="Graduate" />
            <h3>Garment Construction</h3>
            <p>Professional assembly techniques to produce market-ready pieces.</p>
          </article>
        </div>
      </section>

      <section className="page-section about container">
        <div className="split-layout">
          <div>
            <p className="eyebrow">About</p>
            <h2>Founded by Mrs. Sandhya</h2>
            <p>
              Mrs. Sandhya turned her lifelong passion for tailoring into a teaching practice focused on
              clear, hands-on instruction that empowers learners to build careers and businesses.
            </p>
          </div>
          <div className="founder-hero">
            <img src={founderImg} alt="Founder" />
          </div>
        </div>
      </section>

      <section className="page-section testimonials container">
        <p className="eyebrow">Testimonials</p>
        <h2>What our students say</h2>
        <div className="testimonials-grid">
          <blockquote className="testimonial">
            "Practical lessons and personal guidance helped me start my tailoring business."
            <cite>- A. Student</cite>
          </blockquote>
          <blockquote className="testimonial">
            "The pattern making module made everything click — now I design confidently."
            <cite>- R. Learner</cite>
          </blockquote>
        </div>
      </section>

      <section className="page-section gallery-preview container">
        <p className="eyebrow">Gallery</p>
        <h2>Studio moments</h2>
        <div className="gallery-grid">
          <div className="gallery-visual"><img src={gradImg} alt="group"/></div>
          <div className="gallery-visual"><img src={proudImg} alt="graduate"/></div>
          <div className="gallery-visual"><img src={patternImg} alt="pattern"/></div>
        </div>
      </section>

      <section className="page-section cta container">
        <div className="cta-inner">
          <h2>Ready to learn?</h2>
          <p>Enroll today or contact us for course details and schedules.</p>
          <a className="btn btn-primary" href="/contact">Contact Us</a>
        </div>
      </section>
    </>
  )
}

const courses = [
  {
    id: 'beginner',
    title: 'Beginner Tailoring',
    price: '₹6,500',
    text: 'Cutting, stitching and finishing – foundations to start sewing with confidence.',
    features: ['Hands-on labs', 'Small batches', 'Certificate'],
  },
  {
    id: 'pattern',
    title: 'Pattern Making',
    price: '₹8,500',
    text: 'Draft accurate blocks, grading basics and design translation.',
    features: ['Pattern blocks', 'Fitting sessions', 'Project work'],
  },
  {
    id: 'garment',
    title: 'Garment Construction',
    price: '₹7,500',
    text: 'Professional assembly techniques and finishing for market-ready garments.',
    features: ['Assembly labs', 'Finishing', 'Industry tips'],
  },
]

export default function CoursesPage() {
  return (
    <div>
      <header className="course-hero modern-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Programs</p>
            <h1>Practical courses crafted for careers</h1>
            <p className="lead">Project-based training, real-world skills, and mentorship to launch your tailoring journey.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#courses">View Courses</a>
              <a className="btn btn-outline" href="/contact">Contact Us</a>
            </div>
          </div>
          <div className="hero-image-wrap" aria-hidden>
            <img src="/src/assets/fashion-hero.jpg" alt="Students in class" className="hero-cover" />
            
          </div>
        </div>
      </header>

      <section id="courses" className="page-section container">
        <div className="courses-grid modern-grid">
          {courses.map((c) => (
            <article key={c.id} className="course-card modern-card">
              <div className="course-card-top">
                <h3>{c.title}</h3>
                <div className="price-badge">{c.price}</div>
              </div>
              <p className="course-desc">{c.text}</p>
              <ul className="course-features modern-features">
                {c.features.map((f) => (
                  <li key={f} className="feature-item">{f}</li>
                ))}
              </ul>
              <div className="course-actions">
                <a className="btn btn-primary" href="/contact">Enroll</a>
                <a className="btn btn-outline" href={`/courses/${c.id}`}>Details</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

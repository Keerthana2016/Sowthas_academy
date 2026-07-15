import gradImg from '../assets/group-graduation.jpg'
import proudImg from '../assets/proud-graduate.jpg'
import certificateImg from '../assets/certificate-presentation.jpg'

const testimonials = [
  {
    quote: 'Practical lessons and personal guidance helped me start my tailoring business.',
    author: 'A. Student',
    role: 'Alumna',
    img: proudImg,
  },
  {
    quote: 'The pattern making module made everything click — now I design confidently.',
    author: 'R. Learner',
    role: 'Student',
    img: gradImg,
  },
  {
    quote: 'Coursework was hands-on and the instructors really cared about our progress.',
    author: 'P. Graduate',
    role: 'Graduate',
    img: certificateImg,
  },
  {
    quote: 'I improved my stitching speed and started taking small orders.',
    author: 'C. Kumar',
    role: 'Alumnus',
    img: proudImg,
  },
  {
    quote: 'The mentors helped me build a portfolio and understand fitting.',
    author: 'S. Priya',
    role: 'Student',
    img: gradImg,
  },
]

export default function TestimonialsPage() {
  return (
    <div className="page-section">
      <header className="testimonials-hero">
        <div className="container">
          <p className="eyebrow">Testimonials</p>
          <h1>What our students say</h1>
          <p className="lead">Real stories from graduates who started careers and businesses after learning with us.</p>
        </div>
      </header>

      <div className="testimonials-purple">
        <div className="container">
          <div className="purple-grid">
            {testimonials.map((t, i) => (
              <article key={i} className="purple-card">
                <div className="purple-body">
                  <div className="purple-quote">{t.quote}</div>
                </div>
                <div className="purple-meta">
                  <img src={t.img} alt={t.author} />
                  <div>
                    <strong>{t.author}</strong>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

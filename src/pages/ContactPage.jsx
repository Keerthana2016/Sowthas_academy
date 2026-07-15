import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // In a real app you'd send this to a server. For now, log and show success.
    console.log('Contact form submitted', form)
    setSent(true)
    setForm({ name: '', email: '', phone: '', course: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="page-section contact-section">
      <div className="page-header">
        <p className="eyebrow">Contact</p>
        <h1>Start your journey with Sowthas Fashion Academy.</h1>
        <p>Whether you are beginning fresh or growing your skills, we would love to support your next step.</p>
      </div>

      <div className="contact-grid container">
        <div className="contact-card">
          <h3>Get in touch</h3>
          <p>Email: info@sowthasfashionacademy.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Chennai, Tamil Nadu</p>
          <a className="btn btn-primary" href="mailto:info@sowthasfashionacademy.com">
            Enquire Now
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
          </div>

          <div className="form-row">
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={handleChange} />
            </label>
            <label>
              Interested course
              <select name="course" value={form.course} onChange={handleChange}>
                <option value="">Choose a course</option>
                <option value="beginner">Beginner Tailoring</option>
                <option value="pattern">Pattern Making</option>
                <option value="garment">Garment Construction</option>
              </select>
            </label>
          </div>

          <label>
            Message
            <textarea name="message" value={form.message} onChange={handleChange} rows={6} />
          </label>

          <div style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'center' }}>
            <button type="submit" className="btn btn-primary">Send message</button>
            {sent && <div className="form-sent">Thanks — we received your message.</div>}
          </div>
        </form>
      </div>
    </section>
  )
}

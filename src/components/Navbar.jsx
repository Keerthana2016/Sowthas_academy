import { NavLink } from 'react-router-dom'
import logo from '../assets/logo-mark.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="brand-block">
        <img src={logo} alt="Sowthas logo" className="brand-mark" />
        <div>
          <p className="brand-name">Sowthas Fashion Academy</p>
          <p className="brand-tag">Tailoring • Designing • Confidence</p>
        </div>
      </div>

      <nav className="site-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

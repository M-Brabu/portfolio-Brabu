import { NavLink, Link, useLocation } from 'react-router-dom'

function Navbar() {
  const { pathname, hash } = useLocation()

  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link'

  const isProjectsActive =
    pathname === '/project' && hash !== '#automation-projects'
  const isAutomationsActive =
    pathname === '/project' && hash === '#automation-projects'

  return (
    <header className="navbar">
      <Link to="/" className="brabu-nav">
        <span className="brand-dot" aria-hidden="true" />
        <span>Brabu M</span>
      </Link>
      <nav className="nav-btn-group" aria-label="Main navigation">
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <Link
          to="/project"
          className={isProjectsActive ? 'nav-link active' : 'nav-link'}
        >
          Projects
        </Link>
        <Link
          to="/project#automation-projects"
          className={isAutomationsActive ? 'nav-link active' : 'nav-link'}
        >
          Automations
        </Link>
        <NavLink to="/skills" className={linkClass}>
          Skills
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar

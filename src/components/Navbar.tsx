
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()

  function scrollToAbout() {
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        The Reading Room
      </Link>

      <nav>
        <Link to="/">Home</Link>

        <Link to="/books">Our Collection</Link>

        {location.pathname === '/' ? (
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault()
              scrollToAbout()
            }}
          >
            About
          </a>
        ) : (
          <Link to="/#about">About</Link>
        )}
      </nav>

      <Link to="/books" className="nav-link">
        Explore Books
      </Link>
    </header>
  )
}

export default Navbar

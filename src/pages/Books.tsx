
import { Link } from 'react-router-dom'
import BookCollection from '../components/BookCollection'
import '../App.css'

function Books() {
  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="brand">
          The Reading Room
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/books">Our Collection</Link>
          <Link to="/#about">About</Link>
        </nav>

        <Link to="/books" className="nav-link">
          Explore Books
        </Link>
      </header>

      <main>
        <BookCollection />
      </main>

      <footer className="footer">
        <span>The Reading Room</span>
        <span>A place for stories and readers.</span>
      </footer>
    </div>
  )
}

export default Books


import { Link } from 'react-router-dom'
import '../App.css'

function Home() {
  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="brand">
          The Reading Room
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/books">Our Collection</Link>

          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault()
              scrollToSection('about')
            }}
          >
            About
          </a>
        </nav>

        <Link to="/books" className="nav-link">
          Explore Books
        </Link>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">A LITTLE SPACE FOR GREAT STORIES</p>

            <h1>
              Find your next
              <br />
              favourite <em>chapter.</em>
            </h1>

            <p className="hero-description">
              A thoughtfully curated collection of books to discover,
              borrow and return. There is always another story waiting.
            </p>

            <Link to="/books" className="primary-button">
              Browse the collection
            </Link>
          </div>

          <div className="hero-art" aria-label="A selection of books">
            <div className="book-stack">
              <div className="stack-book stack-book-one">
                <span>East of Eden</span>
                <small>John Steinbeck</small>
              </div>

              <div className="stack-book stack-book-two">
                <span>Jane Eyre</span>
                <small>Charlotte Brontë</small>
              </div>

              <div className="stack-book stack-book-three">
                <span>The Secret History</span>
                <small>Donna Tartt</small>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow">MORE THAN JUST BOOKS</p>

          <h2>Every good story deserves to be shared.</h2>

          <p>
            The Reading Room is a small lending library built around the
            joy of discovering stories, revisiting classics and finding
            something unexpected on the shelf.
          </p>
        </section>
      </main>

      <footer className="footer">
        <span>The Reading Room</span>
        <span>A place for stories and readers.</span>
      </footer>
    </div>
  )
}

export default Home

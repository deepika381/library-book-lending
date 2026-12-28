
import { useState } from 'react'
import './App.css'

type Book = {
  id: number
  title: string
  author: string
  genre: string
  isbn: string
  available: boolean
}

const initialBooks: Book[] = [
  {
    id: 1,
    title: 'East of Eden',
    author: 'John Steinbeck',
    genre: 'Literary Fiction',
    isbn: '9780140186390',
    available: true,
  },
  {
    id: 2,
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    genre: 'Classic',
    isbn: '9780141441146',
    available: true,
  },
  {
    id: 3,
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    genre: 'Historical Fiction',
    isbn: '9781501161933',
    available: false,
  },
  {
    id: 4,
    title: 'The Secret History',
    author: 'Donna Tartt',
    genre: 'Literary Fiction',
    isbn: '9781400031702',
    available: true,
  },
  {
    id: 5,
    title: 'The Wedding People',
    author: 'Alison Espach',
    genre: 'Contemporary Fiction',
    isbn: '9780593540428',
    available: true,
  },
  {
    id: 6,
    title: 'The Bell Jar',
    author: 'Sylvia Plath',
    genre: 'Classic',
    isbn: '9780060837020',
    available: false,
  },
  {
    id: 7,
    title: 'Rebecca',
    author: 'Daphne du Maurier',
    genre: 'Gothic Fiction',
    isbn: '9780380730407',
    available: true,
  },
  {
    id: 8,
    title: 'The Goldfinch',
    author: 'Donna Tartt',
    genre: 'Literary Fiction',
    isbn: '9780316055437',
    available: true,
  },
  {
    id: 9,
    title: 'Never Let Me Go',
    author: 'Kazuo Ishiguro',
    genre: 'Literary Fiction',
    isbn: '9781400078776',
    available: true,
  },
  {
    id: 10,
    title: 'Little Women',
    author: 'Louisa May Alcott',
    genre: 'Classic',
    isbn: '9780147514011',
    available: true,
  },
]

function App() {
  const [books] = useState(initialBooks)
  const [search, setSearch] = useState('')

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.genre}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          The Reading Room
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#collection">Our Collection</a>
          <a href="#about">About</a>
        </nav>

        <a href="#collection" className="nav-link">
          Explore Books
        </a>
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

            <a href="#collection" className="primary-button">
              Browse the collection
            </a>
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

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED FOR CURIOUS READERS</p>

              <h2>Our collection</h2>

              <p className="section-description">
                Classics, contemporary fiction and stories worth staying up for.
              </p>
            </div>

            <span className="book-count">{books.length} books</span>
          </div>

          <div className="search-area">
            <label htmlFor="book-search">Find a book</label>

            <input
              id="book-search"
              type="search"
              placeholder="Search by title, author or genre..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="book-grid">
            {filteredBooks.map((book) => (
              <article className="book-card" key={book.id}>
                <img
                  className="book-cover"
                  src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`}
                  alt={`Cover of ${book.title}`}
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden'
                  }}
                />

                <div className="book-information">
                  <h3>{book.title}</h3>

                  <p>{book.author}</p>

                  <div className="book-meta">
                    <span>{book.genre}</span>

                    <span className={book.available ? 'available' : 'borrowed'}>
                      {book.available ? 'Available' : 'Borrowed'}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <p className="empty-message">
              No books found. Try another title or author.
            </p>
          )}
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

export default App

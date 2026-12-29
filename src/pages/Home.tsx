import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

type Book = {
  id: number
  title: string
  author: string
  genre: string
  isbn: string
  available: boolean
}

type BookForm = {
  title: string
  author: string
  genre: string
  isbn: string
  available: boolean
}

type FormErrors = {
  title?: string
  author?: string
  genre?: string
  isbn?: string
}

const emptyForm: BookForm = {
  title: '',
  author: '',
  genre: '',
  isbn: '',
  available: true,
}

function Home() {
  const [books, setBooks] = useState<Book[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingBookId, setEditingBookId] = useState<number | null>(null)
  const [form, setForm] = useState<BookForm>(emptyForm)
  const [formErrors, setFormErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState('')

  // Scroll to a section without changing the HashRouter route
  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  // Load saved books from localStorage or fetch the original JSON collection
  useEffect(() => {
    const controller = new AbortController()

    async function fetchBooks() {
      try {
        setLoading(true)
        setError('')

        try {
          const savedBooks = localStorage.getItem('readingRoomBooks')

          if (savedBooks !== null) {
            const parsedBooks: unknown = JSON.parse(savedBooks)

            if (Array.isArray(parsedBooks)) {
              setBooks(parsedBooks as Book[])
              return
            }
          }
        } catch {
          // If saved data cannot be read, load the original JSON instead
        }

        const response = await fetch(
          `${import.meta.env.BASE_URL}books.json`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to load the book collection.')
        }

        const data: Book[] = await response.json()
        setBooks(data)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => {
      controller.abort()
    }
  }, [])

  // Automatically save the collection whenever it changes
  useEffect(() => {
    if (!loading && !error) {
      try {
        localStorage.setItem('readingRoomBooks', JSON.stringify(books))
      } catch {
        console.error('Unable to save the book collection to localStorage.')
      }
    }
  }, [books, loading, error])

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.genre}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  )

  function handleFormChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target

    if (name === 'available') {
      setForm((previous) => ({
        ...previous,
        available: value === 'true',
      }))
    } else {
      setForm((previous) => ({
        ...previous,
        [name]: value,
      }))
    }

    setFormErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }))

    setSuccessMessage('')
  }

  function validateForm(): boolean {
    const errors: FormErrors = {}

    if (!form.title.trim()) {
      errors.title = 'Please enter the book title.'
    }

    if (!form.author.trim()) {
      errors.author = "Please enter the author's name."
    }

    if (!form.genre) {
      errors.genre = 'Please select a genre.'
    }

    const cleanIsbn = form.isbn.replace(/[-\s]/g, '')

    if (!cleanIsbn) {
      errors.isbn = 'Please enter the ISBN.'
    } else if (!/^(?:\d{10}|\d{13})$/.test(cleanIsbn)) {
      errors.isbn = 'ISBN must contain exactly 10 or 13 digits.'
    }

    setFormErrors(errors)

    return Object.keys(errors).length === 0
  }

  function handleEditBook(book: Book) {
    setForm({
      title: book.title,
      author: book.author,
      genre: book.genre,
      isbn: book.isbn,
      available: book.available,
    })

    setEditingBookId(book.id)
    setShowAddForm(true)
    setFormErrors({})
    setSuccessMessage('')

    scrollToSection('collection')
  }

  function handleDeleteBook(book: Book) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`,
    )

    if (!confirmed) {
      return
    }

    setBooks((previous) =>
      previous.filter((existingBook) => existingBook.id !== book.id),
    )

    if (editingBookId === book.id) {
      handleCloseForm()
    }

    setSuccessMessage(`"${book.title}" has been removed from the collection.`)
  }

  // Add a new book or update an existing book
  function handleAddBook(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    if (editingBookId !== null) {
      const updatedBook: Book = {
        id: editingBookId,
        title: form.title.trim(),
        author: form.author.trim(),
        genre: form.genre,
        isbn: form.isbn.replace(/[-\s]/g, ''),
        available: form.available,
      }

      setBooks((previous) =>
        previous.map((book) =>
          book.id === editingBookId ? updatedBook : book,
        ),
      )

      setForm(emptyForm)
      setFormErrors({})
      setShowAddForm(false)
      setEditingBookId(null)
      setSuccessMessage(`"${updatedBook.title}" has been updated.`)
      return
    }

    const newBook: Book = {
      id: Math.max(0, ...books.map((book) => book.id)) + 1,
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre,
      isbn: form.isbn.replace(/[-\s]/g, ''),
      available: form.available,
    }

    setBooks((previous) => [...previous, newBook])
    setForm(emptyForm)
    setFormErrors({})
    setShowAddForm(false)
    setSearch('')
    setSuccessMessage(`"${newBook.title}" has been added to the collection.`)
  }

  function handleCloseForm() {
    setShowAddForm(false)
    setEditingBookId(null)
    setForm(emptyForm)
    setFormErrors({})
  }

  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="brand">
          The Reading Room
        </Link>

        <nav>
          <Link to="/">Home</Link>

          <a
            href="#collection"
            onClick={(event) => {
              event.preventDefault()
              scrollToSection('collection')
            }}
          >
            Our Collection
          </a>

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

        <a
          href="#collection"
          className="nav-link"
          onClick={(event) => {
            event.preventDefault()
            scrollToSection('collection')
          }}
        >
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

            <a
              href="#collection"
              className="primary-button"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('collection')
              }}
            >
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

          <div className="collection-actions">
            <button
              type="button"
              className="add-book-button"
              onClick={() => {
                if (showAddForm && editingBookId === null) {
                  handleCloseForm()
                } else {
                  setForm(emptyForm)
                  setEditingBookId(null)
                  setFormErrors({})
                  setSuccessMessage('')
                  setShowAddForm(true)
                }
              }}
            >
              {showAddForm && editingBookId === null
                ? 'Close form'
                : '+ Add a Book'}
            </button>
          </div>

          {successMessage && (
            <p className="success-message" role="status">
              {successMessage}
            </p>
          )}

          {showAddForm && (
            <form className="book-form" onSubmit={handleAddBook} noValidate>
              <h3>
                {editingBookId !== null
                  ? 'Edit book details'
                  : 'Add a new book'}
              </h3>

              <div className="form-field">
                <label htmlFor="title">Book title</label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleFormChange}
                  placeholder="Enter book title"
                  aria-invalid={Boolean(formErrors.title)}
                  aria-describedby={formErrors.title ? 'title-error' : undefined}
                />
                {formErrors.title && (
                  <span className="field-error" id="title-error">
                    {formErrors.title}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="author">Author</label>
                <input
                  id="author"
                  name="author"
                  type="text"
                  value={form.author}
                  onChange={handleFormChange}
                  placeholder="Enter author's name"
                  aria-invalid={Boolean(formErrors.author)}
                  aria-describedby={formErrors.author ? 'author-error' : undefined}
                />
                {formErrors.author && (
                  <span className="field-error" id="author-error">
                    {formErrors.author}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="genre">Genre</label>
                <select
                  id="genre"
                  name="genre"
                  value={form.genre}
                  onChange={handleFormChange}
                  aria-invalid={Boolean(formErrors.genre)}
                  aria-describedby={formErrors.genre ? 'genre-error' : undefined}
                >
                  <option value="">Select a genre</option>
                  <option value="Literary Fiction">Literary Fiction</option>
                  <option value="Classic">Classic</option>
                  <option value="Historical Fiction">Historical Fiction</option>
                  <option value="Contemporary Fiction">Contemporary Fiction</option>
                  <option value="Gothic Fiction">Gothic Fiction</option>
                  <option value="Mystery">Mystery</option>
                  <option value="Romance">Romance</option>
                  <option value="Fantasy">Fantasy</option>
                  <option value="Science Fiction">Science Fiction</option>
                  <option value="Other">Other</option>
                </select>
                {formErrors.genre && (
                  <span className="field-error" id="genre-error">
                    {formErrors.genre}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="isbn">ISBN</label>
                <input
                  id="isbn"
                  name="isbn"
                  type="text"
                  value={form.isbn}
                  onChange={handleFormChange}
                  placeholder="Enter 10 or 13 digit ISBN"
                  aria-invalid={Boolean(formErrors.isbn)}
                  aria-describedby={formErrors.isbn ? 'isbn-error' : undefined}
                />
                {formErrors.isbn && (
                  <span className="field-error" id="isbn-error">
                    {formErrors.isbn}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="available">Availability</label>
                <select
                  id="available"
                  name="available"
                  value={String(form.available)}
                  onChange={handleFormChange}
                >
                  <option value="true">Available</option>
                  <option value="false">Borrowed</option>
                </select>
              </div>

              <button type="submit" className="add-book-button">
                {editingBookId !== null
                  ? 'Save changes'
                  : 'Add book to collection'}
              </button>
            </form>
          )}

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

          {loading && (
            <p className="loading-message" role="status">
              Gathering your books...
            </p>
          )}

          {error && (
            <p className="error-message" role="alert">
              {error} Please check that books.json exists inside the public folder.
            </p>
          )}

          {!loading && !error && (
            <>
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

                      <div className="book-card-actions">
                        <button
                          type="button"
                          className="edit-book-button"
                          onClick={() => handleEditBook(book)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-book-button"
                          onClick={() => handleDeleteBook(book)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {filteredBooks.length === 0 && (
                <p className="empty-message">
                  {books.length === 0
                    ? 'There are no books in the collection yet.'
                    : 'No books found. Try another title or author.'}
                </p>
              )}
            </>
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

export default Home
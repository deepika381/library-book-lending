
import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Books from './pages/Books'

function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>Sorry, we couldn't find the page you're looking for.</p>
      <Link to="/">Return to The Reading Room</Link>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books" element={<Books />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App

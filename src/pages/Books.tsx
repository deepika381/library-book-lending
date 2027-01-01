
import Navbar from '../components/Navbar'
import BookCollection from '../components/BookCollection'
import '../App.css'

function Books() {
  return (
    <div className="app">
      <Navbar />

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

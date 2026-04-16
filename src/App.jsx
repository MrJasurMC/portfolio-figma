import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import About from './pages/About/About.jsx'
import Home from './pages/Home/Home.jsx'
import Portfolio from './pages/Projects/Projects.jsx'
import Contact from './pages/Contact/Contact.jsx'
import Projects from './pages/Projects/Projects.jsx'
import Modal from "./pages/Modal/Modal.jsx"

function App() {

  return (
    <section className='container'>
      <Header />
      <main>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/portfolio' element={<Portfolio />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/modal' element={<Modal />} />
        </Routes>
      </main>
      <Footer />
    </section>
  )
}
export default App
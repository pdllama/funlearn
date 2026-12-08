import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router'
import Navbar from './navbar'
import Footer from './components/footer'
import "./App.css"
import HomePage from './routes/home'
import Plans from './routes/plans'
import ContactModal from './components/contactmodal/contactmodal'
import Purchase from './routes/purchase'
import Tutors from './routes/tutors'
import AboutUs from './routes/about'
import { ContactContext } from './contact'

/** Jump to the top on every page change (unless a page asks to scroll somewhere itself). */
function ScrollToTop() {
  const { pathname, state } = useLocation()
  useEffect(() => {
    if (!state?.scrollToServices) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, state])
  return null
}

function NotFound() {
  return (
    <main className='container-x section flex flex-col items-center text-center gap-5'>
      <span className='eyebrow'>404</span>
      <h1 className='display'>This page skipped class.</h1>
      <p className='lead'>We couldn't find what you were looking for.</p>
      <Link to='/' className='btn btn-primary'>Back to home</Link>
    </main>
  )
}

function App() {

  const [contactModal, setContactModal] = useState(false);
  const openContact = () => setContactModal(true)

  return (
    <BrowserRouter>
      <ContactContext.Provider value={openContact}>
        <ScrollToTop />
        <ContactModal open={contactModal} handleClose={() => setContactModal(false)} />
        <Navbar openContact={openContact} />

        <div className='min-h-[calc(100dvh-72px)]'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path='plans' element={<Plans />} />
          <Route path='plans/:package_name/purchase' element={<Purchase />} />
          <Route path='tutors' element={<Tutors />} />
          <Route path='about-us' element={<AboutUs />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
        </div>

        <Footer />
      </ContactContext.Provider>
    </BrowserRouter>
  )
}

export default App

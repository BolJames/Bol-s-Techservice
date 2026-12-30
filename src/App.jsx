import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import WhatsAppButton from './components/WhatsAppButton'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogDetails from './pages/BlogDetails'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Portfolio from './pages/Portfolio'
import Pricing from './pages/Pricing'
import Services from './pages/Services'

function PageFrame({ children }) {
  return <motion.main className="page-main" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>{children}</motion.main>
}

export default function App() {
  const location = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageFrame><Home /></PageFrame>} />
          <Route path="/about" element={<PageFrame><About /></PageFrame>} />
          <Route path="/services" element={<PageFrame><Services /></PageFrame>} />
          <Route path="/portfolio" element={<PageFrame><Portfolio /></PageFrame>} />
          <Route path="/pricing" element={<PageFrame><Pricing /></PageFrame>} />
          <Route path="/blog" element={<PageFrame><Blog /></PageFrame>} />
          <Route path="/blog/:slug" element={<PageFrame><BlogDetails /></PageFrame>} />
          <Route path="/contact" element={<PageFrame><Contact /></PageFrame>} />
          <Route path="*" element={<PageFrame><NotFound /></PageFrame>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

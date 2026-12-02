import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import About from './pages/About'
import ChapterPage from './pages/Chapter'
import Formulas from './pages/Formulas'
import Home from './pages/Home'
import Labs from './pages/Labs'
import LessonPage from './pages/Lesson'
import NotFound from './pages/NotFound'
import Problems from './pages/Problems'
import Quiz from './pages/Quiz'
import Tools from './pages/Tools'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <ScrollTop />
      <a href="#main" className="skip">Үндсэн агуулга руу шилжих</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chapter/:cid" element={<ChapterPage />} />
          <Route path="/chapter/:cid/:lid" element={<LessonPage />} />
          <Route path="/labs" element={<Labs />} />
          <Route path="/formulas" element={<Formulas />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/quiz/:cid" element={<Quiz />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}

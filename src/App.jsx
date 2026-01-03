import { Routes, Route } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Lazy load components for better performance
const Home = lazy(() => import('./components/Home'))
const About = lazy(() => import('./components/About'))
const Skills = lazy(() => import('./components/Skills'))
const Projects = lazy(() => import('./components/Projects'))
const Experience = lazy(() => import('./components/Experience'))
const Services = lazy(() => import('./components/Services'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Contact = lazy(() => import('./components/Contact'))

const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
  </div>
)

function App() {
  return (
    <>
      <Helmet>
        <title>Niri - Full Stack Developer Portfolio</title>
        <meta
          name="description"
          content="Professional portfolio of Niri, a Full-Stack Developer specializing in React, Node.js, and modern web technologies."
        />
        <meta name="keywords" content="Full Stack Developer, React Developer, Web Developer, Portfolio" />
        <meta property="og:title" content="Niri - Full Stack Developer Portfolio" />
        <meta
          property="og:description"
          content="Professional portfolio showcasing projects, skills, and experience in web and mobile development."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<LoadingSpinner />}>
                  <Home />
                  <About />
                  <Skills />
                  <Projects />
                  <Experience />
                  <Services />
                  <Testimonials />
                  <Contact />
                </Suspense>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App





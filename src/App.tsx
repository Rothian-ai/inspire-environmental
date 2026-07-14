import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { SmoothScroll } from './components/layout/SmoothScroll'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { PageTransition } from './components/layout/PageTransition'

import Home from './pages/Home'

const ExpertiseIndex = lazy(() => import('./pages/ExpertisePages').then((m) => ({ default: m.ExpertiseIndex })))
const ExpertiseDetail = lazy(() => import('./pages/ExpertisePages').then((m) => ({ default: m.ExpertiseDetail })))
const SectorsIndex = lazy(() => import('./pages/SectorPages').then((m) => ({ default: m.SectorsIndex })))
const SectorDetail = lazy(() => import('./pages/SectorPages').then((m) => ({ default: m.SectorDetail })))
const ServicesIndex = lazy(() => import('./pages/ServicePages').then((m) => ({ default: m.ServicesIndex })))
const ServiceDetail = lazy(() => import('./pages/ServicePages').then((m) => ({ default: m.ServiceDetail })))
const ProjectsIndex = lazy(() => import('./pages/ProjectPages').then((m) => ({ default: m.ProjectsIndex })))
const ProjectDetail = lazy(() => import('./pages/ProjectPages').then((m) => ({ default: m.ProjectDetail })))
const About = lazy(() => import('./pages/About'))
const Safety = lazy(() => import('./pages/Safety'))
const Geographies = lazy(() => import('./pages/Geographies'))
const Careers = lazy(() => import('./pages/Careers'))
const Contact = lazy(() => import('./pages/Contact'))
const Resources = lazy(() => import('./pages/Resources'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RoutedContent() {
  const location = useLocation()
  return (
    <Suspense fallback={<div className="min-h-svh bg-abyss" aria-hidden />}>
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/our-expertise" element={<ExpertiseIndex />} />
            <Route path="/expertise/:slug" element={<ExpertiseDetail />} />
            <Route path="/sectors" element={<SectorsIndex />} />
            <Route path="/sector/:slug" element={<SectorDetail />} />
            <Route path="/services" element={<ServicesIndex />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="/projects" element={<ProjectsIndex />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/safety-and-responsibility" element={<Safety />} />
            <Route path="/geographies" element={<Geographies />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/talk-to-an-expert" element={<Contact />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </Suspense>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <ScrollToTop />
        <ScrollProgress />
        <Navbar />
        <RoutedContent />
        <Footer />
      </SmoothScroll>
    </BrowserRouter>
  )
}

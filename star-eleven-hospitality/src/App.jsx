import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Employers from './pages/Employers'
import JobSeekers from './pages/JobSeekers'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

export default function App() { return <Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="services" element={<Services />} /><Route path="employers" element={<Employers />} /><Route path="job-seekers" element={<JobSeekers />} /><Route path="contact" element={<Contact />} /><Route path="privacy-policy" element={<Legal type="privacy" />} /><Route path="terms" element={<Legal type="terms" />} /><Route path="*" element={<NotFound />} /></Route></Routes> }

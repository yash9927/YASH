import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo'

export default function NotFound() { return <section className="grid min-h-[65vh] place-items-center bg-ivory px-4 py-20 text-center"><Seo title="Page Not Found | Star Eleven Hospitality" description="The requested page could not be found." /><div><span className="text-8xl font-bold text-gold">404</span><h1 className="mt-5 text-4xl">This page is not available.</h1><p className="mt-4 text-slate">The address may have changed, or the page may no longer exist.</p><Link to="/" className="btn-primary mt-7"><ArrowLeft size={17} /> Return home</Link></div></section> }

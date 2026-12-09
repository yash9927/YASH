import { Link } from 'react-router-dom'
import { company, navigation, services } from '../data/companyData'
import Logo from './Logo'

export default function Footer() {
  return <footer className="bg-ink text-white"><div className="container-shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
    <div className="sm:col-span-2 lg:col-span-1"><Logo light /><p className="mt-5 max-w-sm text-sm leading-6 text-white/65">Manpower and hospitality staffing support for employers, alongside opportunity coordination for candidates.</p></div>
    <div><h2 className="font-sans text-sm font-bold uppercase tracking-widest text-gold-champagne">Navigate</h2><ul className="mt-4 space-y-3">{navigation.slice(1).map(i => <li key={i.to}><Link className="text-sm text-white/70 hover:text-gold-champagne" to={i.to}>{i.label}</Link></li>)}</ul></div>
    <div><h2 className="font-sans text-sm font-bold uppercase tracking-widest text-gold-champagne">Services</h2><ul className="mt-4 space-y-3">{services.slice(0, 5).map(([name]) => <li key={name}><Link className="text-sm text-white/70 hover:text-gold-champagne" to="/services">{name}</Link></li>)}</ul></div>
    <div><h2 className="font-sans text-sm font-bold uppercase tracking-widest text-gold-champagne">Registered Office</h2><address className="mt-4 text-sm not-italic leading-6 text-white/70">{company.address}</address><p className="mt-4 text-sm text-white/70">CIN: {company.cin}</p><p className="mt-2 text-sm text-gold-champagne">{company.phone}</p><p className="mt-1 text-sm text-gold-champagne">{company.email}</p></div>
  </div><div className="border-t border-white/10"><div className="container-shell flex flex-col gap-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p><div className="flex gap-5"><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></div></div></div></footer>
}

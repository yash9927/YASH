import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { navigation } from '../data/companyData'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) }, [location.pathname, reduce])
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 10); fn(); window.addEventListener('scroll', fn, { passive: true }); return () => window.removeEventListener('scroll', fn) }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  useEffect(() => { const fn = (event) => { if (event.key === 'Escape') setOpen(false) }; document.addEventListener('keydown', fn); return () => document.removeEventListener('keydown', fn) }, [])
  const navClass = ({ isActive }) => `relative rounded-md px-2 py-2 text-sm font-semibold transition after:absolute after:inset-x-2 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold-dark after:transition-transform hover:text-ink hover:after:scale-x-100 ${isActive ? 'text-gold-dark after:scale-x-100' : 'text-ink/70'}`
  return <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm transition-shadow ${scrolled ? 'border-stone-200 shadow-md' : 'border-transparent'}`}>
    <div className="container-shell flex min-h-[76px] items-center justify-between gap-6 py-2">
      <Logo />
      <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">{navigation.map(item => <NavLink key={item.to} to={item.to} className={navClass}>{item.label}</NavLink>)}<NavLink to="/employers" className="group ml-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-gold-dark hover:text-white focus-visible:ring-gold-dark">Request Manpower <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5" /></NavLink></nav>
      <button type="button" className="grid h-12 w-12 place-items-center rounded-lg border border-stone-300 text-ink transition hover:border-gold-dark hover:text-gold-dark lg:hidden" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>
        <AnimatePresence mode="wait" initial={false}>{open ? <motion.span key="close" initial={reduce ? false : { rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ opacity: 0 }}><X /></motion.span> : <motion.span key="menu" initial={reduce ? false : { rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ opacity: 0 }}><Menu /></motion.span>}</AnimatePresence>
      </button>
    </div>
    <AnimatePresence>{open && <motion.div id="mobile-navigation" className="fixed inset-x-0 top-[88px] h-[calc(100dvh-88px)] overflow-y-auto border-t border-stone-200 bg-white lg:hidden" initial={reduce ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .25 }}><nav aria-label="Mobile navigation" className="container-shell flex flex-col gap-2 py-6">{navigation.map(item => <NavLink onClick={() => setOpen(false)} key={item.to} to={item.to} className={({ isActive }) => `rounded-xl px-4 py-4 text-lg font-semibold transition ${isActive ? 'bg-beige text-gold-dark' : 'text-ink hover:bg-ivory'}`}>{item.label}</NavLink>)}<NavLink onClick={() => setOpen(false)} to="/employers" className="group mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition hover:bg-gold-dark hover:text-white">Request Manpower <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5" /></NavLink></nav></motion.div>}</AnimatePresence>
  </header>
}

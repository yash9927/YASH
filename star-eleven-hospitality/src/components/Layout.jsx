import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() { return <><a href="#main-content" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-md bg-ink px-4 py-3 text-white focus:translate-y-0">Skip to content</a><Header /><main id="main-content"><Outlet /></main><Footer /></> }

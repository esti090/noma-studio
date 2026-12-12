import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { categories } from '../mock/categories.js'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="site-layout">
      <Navbar categories={categories} />
      <Outlet />
      <Footer />
    </div>
  )
}

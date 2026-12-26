
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Smartphone,
  ShoppingBag,
  User,
  Menu,
  X,
  ArrowLeftRight,
  Search,
  LogOut,
  Package,
  ChevronDown,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useCompare } from '../context/CompareContext'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/phones', label: 'Phones' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/compare', label: 'Compare' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')

  const { totalItems } = useCart()
  const { ids } = useCompare()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/phones?search=${encodeURIComponent(query.trim())}`)
    setOpen(false)
    setQuery('')
  }

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    setOpen(false)
    navigate('/')
  }

  const closeMobile = () => setOpen(false)

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-ink-900 px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
        <span className="font-bold text-brand-200">Free Delivery</span>
        <span className="mx-2 text-white/40">|</span>
        On orders above Rs. 50,000
        <span className="mx-2 text-white/40">|</span>
        Official warranty on every phone
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[19] items-center justify-between gap-5">

            {/* Logo */}
            <Link
              to="/"
              onClick={closeMobile}
              className="group flex shrink-0 items-center gap-2.5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/20 transition duration-300 group-hover:scale-105">
                <Smartphone size={23} strokeWidth={2.2} />
              </span>

              <span className="text-[23px] font-extrabold tracking-tight text-ink-900">
                Mobi<span className="text-brand-600">Hub</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `relative rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-ink-900'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Search */}
            <form
              onSubmit={handleSearch}
              className="hidden max-w-[65.2]] flex-1 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition focus-within:border-brand-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-600/10 md:flex"
            >
              <Search size={17} className="shrink-0 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search phones..."
                className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-ink-900 outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                aria-label="Search"
                className="rounded-lg p-1.5 text-gray-500 transition hover:bg-brand-50 hover:text-brand-600"
              >
                <Search size={17} />
              </button>
            </form>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-3 sm:gap-4">

              {/* Compare */}
              <Link
                to="/compare"
                title="Compare phones"
                className="relative hidden rounded-xl p-2.5 text-gray-600 transition hover:bg-brand-50 hover:text-brand-600 sm:block"
              >
                <ArrowLeftRight size={21} strokeWidth={1.9} />
                {ids.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-[4.5] min-w-[4.5] items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {ids.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                title="Shopping cart"
                className="relative rounded-xl p-2.5 text-gray-600 transition hover:bg-brand-50 hover:text-brand-600"
              >
                <ShoppingBag size={21} strokeWidth={1.9} />
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 12 }}
                    className="absolute -right-1 -top-1 flex h-[4.5] min-w-[4.5] items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Link>

              {/* User Account */}
              {user ? (
                <div className="relative hidden lg:block">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 transition hover:border-brand-200 hover:bg-gray-50"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                      {user.name[0].toUpperCase()}
                    </span>
                    <span className="max-w-[22.5] truncate text-sm font-semibold text-ink-900">
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown size={15} className="text-gray-400" />
                  </button>

                  <AnimatePresence>
                    {menuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl shadow-gray-900/10"
                      >
                        <div className="border-b border-gray-100 px-4 py-3">
                          <p className="text-xs text-gray-400">Signed in as</p>
                          <p className="truncate text-sm font-semibold text-ink-900">
                            {user.name}
                          </p>
                        </div>

                        <Link
                          to="/orders"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 hover:text-brand-600"
                        >
                          <Package size={17} />
                          My Orders
                        </Link>

                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                        >
                          <LogOut size={17} />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg lg:flex"
                >
                  <User size={17} />
                  Sign In
                </Link>
              )}

              {/* Mobile Toggle */}
              <button
                onClick={() => setOpen(!open)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                className="rounded-xl border border-gray-200 p-2.5 text-ink-900 transition hover:bg-gray-50 lg:hidden"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-gray-100 bg-white lg:hidden"
            >
              <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">

                {/* Mobile Search */}
                <form
                  onSubmit={handleSearch}
                  className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-3"
                >
                  <Search size={18} className="text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search phones..."
                    className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-brand-600 p-2 text-white transition hover:bg-brand-700"
                  >
                    <Search size={17} />
                  </button>
                </form>

                {/* Navigation Links */}
                <nav className="grid grid-cols-2 gap-2">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.end}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-brand-50 text-brand-700'
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </nav>

                {/* Mobile Compare */}
                <Link
                  to="/compare"
                  onClick={closeMobile}
                  className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700"
                >
                  <span className="flex items-center gap-2">
                    <ArrowLeftRight size={18} />
                    Compare Phones
                  </span>
                  <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs text-brand-700">
                    {ids.length}
                  </span>
                </Link>

                {/* Mobile Account */}
                {user ? (
                  <>
                    <Link
                      to="/orders"
                      onClick={closeMobile}
                      className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      <Package size={18} />
                      My Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={18} />
                      Logout ({user.name.split(' ')[0]})
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMobile}
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
                  >
                    <User size={18} />
                    Login / Signup
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

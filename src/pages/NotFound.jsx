import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Smartphone } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <motion.div
        animate={{ rotate: [-6, 6, -6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="rounded-3xl bg-lilac p-6"
      >
        <Smartphone size={64} className="text-brand-600" />
      </motion.div>
      <h1 className="mt-6 text-6xl font-extrabold tracking-tight">404</h1>
      <p className="mt-2 text-xl font-bold">This page took a wrong turn</p>
      <p className="mt-1 text-gray-500">The page you are looking for does not exist or was moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-semibold text-white hover:bg-brand-600"
        >
          <Home size={18} /> Back to Home
        </Link>
        <Link
          to="/phones"
          className="rounded-full border border-gray-300 px-6 py-3 font-semibold hover:border-brand-600 hover:text-brand-600"
        >
          Browse Phones
        </Link>
      </div>
    </div>
  )
}
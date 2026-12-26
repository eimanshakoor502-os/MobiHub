
import { Link } from 'react-router-dom'
import {
  Smartphone,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div className="lg:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-extrabold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600">
              <Smartphone size={22} />
            </span>
            Mobi<span className="text-blue-400">Hub</span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Discover the latest smartphones and accessories.
            Find your perfect device with a smarter shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h4>

          <ul className="space-y-3 text-sm">
            {[
              ['Home', '/'],
              ['Smartphones', '/phones'],
              ['Accessories', '/accessories'],
              ['Compare Phones', '/compare'],
              ['My Cart', '/cart'],
              ['My Orders', '/orders']
            ].map(([label, path]) => (
              <li key={path}>
                <Link
                  to={path}
                  className="inline-flex items-center gap-1 transition hover:text-blue-400"
                >
                  {label}
                  <ArrowUpRight size={13} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
            Get in Touch
          </h4>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={17} className="shrink-0 text-blue-400" />
              <span>support@mobihub.demo</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-blue-400" />
              <span>+92 300 0000000</span>
            </li>

            <li className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-blue-400" />
              <span>Pakistan</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-slate-400 sm:px-6 md:flex-row md:text-left">
          <p>© 2026 MobiHub. All rights reserved.</p>
          <p>Designed for a smarter shopping experience.</p>
        </div>
      </div>
    </footer>
  )
}

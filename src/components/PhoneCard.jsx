
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, ShoppingCart, ArrowLeftRight, Check, ArrowUpRight } from 'lucide-react'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useCompare } from '../context/CompareContext'

export default function PhoneCard({ phone }) {
  const { addToCart } = useCart()
  const { toggleCompare, isCompared, ids } = useCompare()
  const [added, setAdded] = useState(false)

  const compared = isCompared(phone.id)
  const full = !compared && ids.length >= 3

  const handleAdd = () => {
    addToCart(phone, phone.colors[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:border-blue-200 hover:shadow-[0_16px_40px_rgba(15,23,42,0.09)]"
    >
      {/* Product image area */}
      <div className="relative m-2 flex h-56 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
        <span className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-full border border-slate-100 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">
          <Star size={12} fill="currentColor" className="text-amber-400" />
          {phone.rating}
        </span>

        <button
          type="button"
          onClick={() => toggleCompare(phone.id)}
          disabled={full}
          title={
            compared
              ? 'Remove from compare'
              : full
                ? 'Compare list full'
                : 'Add to compare'
          }
          aria-label={compared ? 'Remove from compare' : 'Add to compare'}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all ${
            compared
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-200 bg-white text-slate-500 hover:border-blue-500 hover:text-blue-600'
          } disabled:cursor-not-allowed disabled:opacity-40`}
        >
          <ArrowLeftRight size={15} />
        </button>

        <Link
  to={`/phones/${phone.id}`}
  className="flex h-full w-full items-center justify-center p-5"
>
  <img
    src={`https://loremflickr.com/500/500/${encodeURIComponent(
      `${phone.brand},${phone.name},smartphone`
    )}?lock=${phone.id}`}
    alt={phone.name}
    loading="lazy"
    onError={(e) => {
      e.currentTarget.src = phone.image
    }}
    className="h-full max-h-48 w-full object-contain transition-transform duration-500 group-hover:scale-110"
  />
</Link>
        <Link
          to={`/phones/${phone.id}`}
          aria-label={`View ${phone.name}`}
          className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-slate-700 opacity-0 shadow-md transition-all duration-300 hover:bg-blue-600 hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Product details */}
      <div className="px-4 pb-4 pt-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
          {phone.brand}
        </p>

        <Link
          to={`/phones/${phone.id}`}
          className="mt-1 block truncate text-base font-bold text-slate-900 transition-colors hover:text-blue-600"
        >
          {phone.name}
        </Link>

        <p className="mt-2 min-h-5 text-xs font-medium text-slate-500">
          {phone.specs.ram}GB RAM
          <span className="mx-1.5 text-slate-300">•</span>
          {phone.specs.storage}GB Storage
          <span className="mx-1.5 text-slate-300">•</span>
          {phone.specs.battery}mAh
        </p>

        <div className="my-4 border-t border-slate-100" />

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Price
            </p>
            <p className="mt-0.5 truncate text-lg font-extrabold tracking-tight text-slate-900">
              {formatPrice(phone.price)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-bold transition-all duration-200 ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 text-white hover:bg-blue-600'
            }`}
          >
            {added ? <Check size={15} /> : <ShoppingCart size={15} />}
            {added ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}

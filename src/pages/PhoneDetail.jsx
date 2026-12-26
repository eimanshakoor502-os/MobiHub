
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Star,
  ShoppingCart,
  Zap,
  Minus,
  Plus,
  ArrowLeftRight,
  Check,
  ChevronRight,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Smartphone,
  PackageCheck,
} from 'lucide-react'
import phones from '../data/phones.json'
import PhoneCard from '../components/PhoneCard'
import { useCart } from '../context/CartContext'
import { useCompare } from '../context/CompareContext'
import { formatPrice } from '../utils/format'

export default function PhoneDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { toggleCompare, isCompared, ids } = useCompare()

  const phone = phones.find((p) => p.id === Number(id))

  const [color, setColor] = useState(phone?.colors[0] || '')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setColor(phone?.colors[0] || '')
    setQty(1)
    setAdded(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [id])

  if (!phone) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <Smartphone size={48} className="mb-4 text-slate-300" />
        <h1 className="text-2xl font-extrabold text-slate-900">
          Phone not found
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          This smartphone may no longer be available.
        </p>
        <Link
          to="/phones"
          className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
        >
          Browse All Phones
        </Link>
      </div>
    )
  }

  const related = phones
    .filter((p) => p.brand === phone.brand && p.id !== phone.id)
    .concat(
      phones.filter((p) => p.brand !== phone.brand && p.id !== phone.id)
    )
    .slice(0, 4)

  const compared = isCompared(phone.id)
  const compareFull = !compared && ids.length >= 3

  const handleAdd = () => {
    if (phone.stock <= 0 || qty > phone.stock) return

    for (let i = 0; i < qty; i++) {
      addToCart(phone, color)
    }

    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    if (phone.stock <= 0 || qty > phone.stock) return

    for (let i = 0; i < qty; i++) {
      addToCart(phone, color)
    }

    navigate('/checkout')
  }

  const specRows = [
    ['Display', phone.specs.display],
    ['Processor', phone.specs.processor],
    ['RAM', `${phone.specs.ram} GB`],
    ['Storage', `${phone.specs.storage} GB`],
    ['Camera', phone.specs.camera],
    ['Battery', `${phone.specs.battery} mAh`],
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm">
          <Link to="/" className="transition hover:text-blue-600">
            Home
          </Link>
          <ChevronRight size={14} />
          <Link to="/phones" className="transition hover:text-blue-600">
            Phones
          </Link>
          <ChevronRight size={14} />
          <Link
            to={`/phones?brand=${encodeURIComponent(phone.brand)}`}
            className="transition hover:text-blue-600"
          >
            {phone.brand}
          </Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-slate-700">{phone.name}</span>
        </nav>

        {/* Product section */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Product image */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
            <div className="relative flex min-h-[85] items-center justify-center rounded-2xl bg-slate-50 p-6 sm:min-h-[120]">
              <span className="absolute left-4 top-4 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600">
                {phone.brand}
              </span>

              <img
                src={phone.image}
                alt={phone.name}
                className="h-72 max-w-full object-contain transition-transform duration-500 hover:scale-105 sm:h-96"
              />
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
              <Smartphone size={15} />
              Product image
            </div>
          </div>

          {/* Product information */}
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
              {phone.brand} Smartphone
            </p>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {phone.name}
            </h1>

            {/* Rating and stock */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5">
                <Star size={15} fill="currentColor" className="text-amber-500" />
                <span className="text-sm font-bold text-slate-800">
                  {phone.rating}
                </span>
              </div>

              {phone.stock > 0 ? (
                <span className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                  <Check size={14} />
                  In Stock · {phone.stock} available
                </span>
              ) : (
                <span className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Price */}
            <div className="mt-7 border-b border-slate-200 pb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Our Price
              </p>
              <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {formatPrice(phone.price)}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Final price displayed in Pakistani Rupees.
              </p>
            </div>

            {/* Short specifications */}
            <div className="mt-6">
              <h2 className="text-sm font-bold text-slate-900">
                Key Features
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-500">
                {phone.specs.display}, {phone.specs.ram}GB RAM,{' '}
                {phone.specs.storage}GB storage and {phone.specs.battery}mAh
                battery.
              </p>
            </div>

            {/* Color selection */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-bold text-slate-900">
                Choose Color:{' '}
                <span className="font-medium text-blue-600">{color}</span>
              </p>

              <div className="flex flex-wrap gap-2">
                {phone.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                      color === c
                        ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-600/10'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-blue-400'
                    }`}
                  >
                    {c}
                    {color === c && (
                      <Check size={13} className="ml-2 inline" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-bold text-slate-900">
                Quantity
              </p>

              <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  className="p-3 text-slate-600 transition hover:bg-slate-100 disabled:opacity-30"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>

                <span className="w-12 text-center text-sm font-bold text-slate-900">
                  {qty}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => Math.min(phone.stock, q + 1))
                  }
                  disabled={qty >= phone.stock}
                  className="p-3 text-slate-600 transition hover:bg-slate-100 disabled:opacity-30"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Purchase buttons */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAdd}
                disabled={phone.stock === 0}
                className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all disabled:cursor-not-allowed disabled:bg-slate-300 ${
                  added
                    ? 'bg-emerald-600'
                    : 'bg-slate-900 hover:bg-blue-600'
                }`}
              >
                {added ? <Check size={18} /> : <ShoppingCart size={18} />}
                {added ? 'Added to Cart!' : 'Add to Cart'}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={phone.stock === 0}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Zap size={18} />
                Buy Now
              </button>
            </div>

            {/* Compare */}
            <button
              type="button"
              onClick={() => toggleCompare(phone.id)}
              disabled={compareFull}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-bold transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                compared
                  ? 'border-blue-200 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-600'
              }`}
            >
              {compared ? <Check size={17} /> : <ArrowLeftRight size={17} />}
              {compared
                ? 'Added to Compare'
                : compareFull
                  ? 'Compare List Full (Max 3)'
                  : 'Add to Compare'}
            </button>

            {ids.length > 0 && (
              <Link
                to="/compare"
                className="mt-3 text-center text-xs font-bold text-blue-600 transition hover:text-blue-800"
              >
                View Compare List ({ids.length})
              </Link>
            )}

            {/* Service benefits */}
            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5">
                <Truck size={20} className="shrink-0 text-blue-600" />
                <span className="text-xs font-semibold text-slate-600">
                  Fast Delivery
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <ShieldCheck size={20} className="shrink-0 text-blue-600" />
                <span className="text-xs font-semibold text-slate-600">
                  Official Warranty
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <RefreshCcw size={20} className="shrink-0 text-blue-600" />
                <span className="text-xs font-semibold text-slate-600">
                  7-Day Returns
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <section className="mt-14">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Product Information
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
              Technical Specifications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Detailed information about {phone.name}.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {specRows.map(([label, value], i) => (
              <div
                key={label}
                className={`grid grid-cols-3 gap-3 px-5 py-4 text-sm sm:px-6 ${
                  i % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                }`}
              >
                <span className="font-bold text-slate-700">{label}</span>
                <span className="col-span-2 wrap-break-words text-slate-500">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-14 pb-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                  More to Explore
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                  You May Also Like
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Discover more smartphones worth checking out.
                </p>
              </div>

              <Link
                to="/phones"
                className="text-sm font-bold text-blue-600 transition hover:text-blue-800"
              >
                View All Phones →
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <PhoneCard key={p.id} phone={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}


import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search,
  Star,
  ShoppingCart,
  Check,
  Package,
  ChevronDown,
  RotateCcw,
} from 'lucide-react'
import accessories from '../data/accessories.json'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

const categories = ['All', ...new Set(accessories.map((a) => a.category))]

function AccessoryCard({ item }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_40px_rgba(15,23,42,0.09)]">
      {/* Product image */}
      <div className="relative m-2 flex h-52 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-5">
        <span className="absolute left-3 top-3 rounded-full border border-slate-100 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500 shadow-sm">
          {item.category}
        </span>

        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full max-h-40 w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Product details */}
      <div className="px-4 pb-4 pt-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-blue-600">
            {item.brand}
          </p>

          <div className="flex shrink-0 items-center gap-1 rounded-md bg-amber-50 px-2 py-1">
            <Star size={12} fill="currentColor" className="text-amber-500" />
            <span className="text-xs font-bold text-slate-700">
              {item.rating}
            </span>
          </div>
        </div>

        <h3 className="mt-2 min-h-12 text-base font-bold leading-6 text-slate-900">
          {item.name}
        </h3>

        <div className="my-4 border-t border-slate-100" />

        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Price
            </p>
            <p className="mt-0.5 truncate text-lg font-extrabold text-slate-900">
              {formatPrice(item.price)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all duration-200 ${
            added
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-900 text-white hover:bg-blue-600'
          }`}
        >
          {added ? <Check size={16} /> : <ShoppingCart size={16} />}
          {added ? 'Added to Cart!' : 'Add to Cart'}
        </button>
      </div>
    </article>
  )
}

export default function Accessories() {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'All'

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')

  const setCategory = (c) => {
    if (c === 'All') setSearchParams({})
    else setSearchParams({ category: c })
  }

  const filtered = useMemo(() => {
    let result = accessories.filter((a) => {
      if (category !== 'All' && a.category !== category) return false

      if (
        search &&
        !`${a.brand} ${a.name}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
        return false

      return true
    })

    if (sort === 'low')
      result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high')
      result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating')
      result = [...result].sort((a, b) => b.rating - a.rating)

    return result
  }, [category, search, sort])

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setSort('default')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            <Package size={15} />
            MobiHub Essentials
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Phone Accessories
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                Complete your setup with quality accessories for your
                everyday tech needs.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
              <p className="text-xs font-medium text-slate-400">
                Available products
              </p>
              <p className="text-xl font-extrabold text-slate-900">
                {filtered.length}
              </p>
            </div>
          </div>
        </div>

        {/* Category tabs */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex min-w-max gap-2 pb-1">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all ${
                  category === c
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Search and sort */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search accessories by name or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div className="relative sm:w-52">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-500"
            >
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
          </div>
        </div>

        {/* Product count */}
        <div className="mb-5 mt-7 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {category === 'All' ? 'All Accessories' : category}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filtered.length} of {accessories.length} products
            </p>
          </div>

          {(search || category !== 'All' || sort !== 'default') && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-xs font-bold text-blue-600 transition hover:text-blue-800"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          )}
        </div>

        {/* Products */}
        {filtered.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-center shadow-sm">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Search size={28} />
            </div>

            <h3 className="text-lg font-bold text-slate-900">
              No accessories found
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Try another search or select a different category.
            </p>

            <button
              onClick={resetFilters}
              className="mt-5 flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
            >
              <RotateCcw size={15} />
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((a) => (
              <AccessoryCard key={a.id} item={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

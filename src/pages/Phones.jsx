
import { useSearchParams } from 'react-router-dom'
import {
  SlidersHorizontal,
  Search,
  RotateCcw,
  Smartphone,
  X,
  ChevronDown,
} from 'lucide-react'
import phones from '../data/phones.json'
import PhoneCard from '../components/PhoneCard'
import { formatPrice } from '../utils/format'
import { useEffect, useMemo, useState } from 'react'

const brands = [...new Set(phones.map((p) => p.brand))]
const rams = [4, 6, 8, 12]
const storages = [64, 128, 256, 512]
const MAX_PRICE =
  Math.ceil(Math.max(...phones.map((p) => p.price)) / 10000) * 10000

export default function Phones() {
  const [searchParams] = useSearchParams()
  const initialBrand = searchParams.get('brand')

  const [selectedBrands, setSelectedBrands] = useState(
    initialBrand ? [initialBrand] : []
  )
  const [selectedRams, setSelectedRams] = useState([])
  const [selectedStorages, setSelectedStorages] = useState([])
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)
  const [sort, setSort] = useState('default')
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    setSearch(searchParams.get('search') || '')
    const brand = searchParams.get('brand')
    setSelectedBrands(brand ? [brand] : [])
  }, [searchParams])

  const toggle = (list, setList, value) => {
    setList(
      list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value]
    )
  }

  const clearFilters = () => {
    setSelectedBrands([])
    setSelectedRams([])
    setSelectedStorages([])
    setMaxPrice(MAX_PRICE)
    setSearch('')
    setSort('default')
  }

  const filtered = useMemo(() => {
    let result = phones.filter((p) => {
      if (selectedBrands.length && !selectedBrands.includes(p.brand))
        return false
      if (selectedRams.length && !selectedRams.includes(p.specs.ram))
        return false
      if (
        selectedStorages.length &&
        !selectedStorages.includes(p.specs.storage)
      )
        return false
      if (p.price > maxPrice) return false
      if (
        search &&
        !`${p.brand} ${p.name}`.toLowerCase().includes(search.toLowerCase())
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
  }, [
    selectedBrands,
    selectedRams,
    selectedStorages,
    maxPrice,
    search,
    sort,
  ])

  const activeFilters =
    selectedBrands.length +
    selectedRams.length +
    selectedStorages.length +
    (maxPrice < MAX_PRICE ? 1 : 0)

  const checkbox = (label, checked, onChange) => (
    <label
      key={label}
      className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 cursor-pointer accent-blue-600"
      />
      <span>{label}</span>
    </label>
  )

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
            <Smartphone size={15} />
            MobiHub Collection
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Explore Smartphones
              </h1>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Discover the right smartphone for your everyday needs.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
              <p className="text-xs font-medium text-slate-400">
                Available phones
              </p>
              <p className="text-xl font-extrabold text-slate-900">
                {filtered.length}
              </p>
            </div>
          </div>
        </div>

        {/* Search and sorting */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search by phone name or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 sm:flex-none">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-700 outline-none transition focus:border-blue-500 sm:min-w-48"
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

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 lg:hidden"
            >
              <SlidersHorizontal size={17} />
              Filters
              {activeFilters > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Active filters */}
        {activeFilters > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">
              Active filters:
            </span>

            {[...selectedBrands, ...selectedRams.map((r) => `${r}GB RAM`),
              ...selectedStorages.map((s) => `${s}GB Storage`)].map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
                >
                  {item}
                </span>
              )
            )}

            <button
              onClick={clearFilters}
              className="ml-1 text-xs font-bold text-slate-500 transition hover:text-red-600"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Main layout */}
        <div className="mt-7 grid gap-7 lg:grid-cols-4">

          {/* Filter sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-28 space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Filters
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Refine your search
                  </p>
                </div>

                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-xs font-bold text-blue-600 transition hover:text-blue-800"
                >
                  <RotateCcw size={13} />
                  Reset
                </button>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-3 text-sm font-bold text-slate-900">
                  Brand
                </h3>
                <div className="space-y-1">
                  {brands.map((b) =>
                    checkbox(b, selectedBrands.includes(b), () =>
                      toggle(selectedBrands, setSelectedBrands, b)
                    )
                  )}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Maximum Price
                  </h3>
                </div>

                <input
                  type="range"
                  min={10000}
                  max={MAX_PRICE}
                  step={5000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full cursor-pointer accent-blue-600"
                />

                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                  <span>Rs. 10,000</span>
                  <span className="font-bold text-blue-600">
                    {formatPrice(maxPrice)}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-3 text-sm font-bold text-slate-900">
                  RAM
                </h3>
                <div className="space-y-1">
                  {rams.map((r) =>
                    checkbox(`${r} GB`, selectedRams.includes(r), () =>
                      toggle(selectedRams, setSelectedRams, r)
                    )
                  )}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-3 text-sm font-bold text-slate-900">
                  Storage
                </h3>
                <div className="space-y-1">
                  {storages.map((s) =>
                    checkbox(`${s} GB`, selectedStorages.includes(s), () =>
                      toggle(selectedStorages, setSelectedStorages, s)
                    )
                  )}
                </div>
              </div>

              <button
                onClick={() => setShowFilters(false)}
                className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white transition hover:bg-blue-600 lg:hidden"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </aside>

          {/* Product grid */}
          <div className="lg:col-span-3">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  All Smartphones
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Showing {filtered.length} of {phones.length} products
                </p>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-center shadow-sm">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Search size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  No phones found
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  We couldn't find smartphones matching your search or filters.
                  Try adjusting your selections.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
                >
                  <RotateCcw size={15} />
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p) => (
                  <PhoneCard key={p.id} phone={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

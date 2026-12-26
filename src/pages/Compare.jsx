
import { Link } from 'react-router-dom'
import {
  ArrowLeftRight,
  X,
  ShoppingCart,
  Trophy,
  Smartphone,
  Trash2,
  Plus,
  Check
} from 'lucide-react'
import phones from '../data/phones.json'
import { useCompare } from '../context/CompareContext'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

const rows = [
  { label: 'Price', get: (p) => p.price, show: (p) => formatPrice(p.price), best: 'min' },
  { label: 'Rating', get: (p) => p.rating, show: (p) => `${p.rating} / 5`, best: 'max' },
  { label: 'RAM', get: (p) => p.specs.ram, show: (p) => `${p.specs.ram} GB`, best: 'max' },
  { label: 'Storage', get: (p) => p.specs.storage, show: (p) => `${p.specs.storage} GB`, best: 'max' },
  { label: 'Battery', get: (p) => p.specs.battery, show: (p) => `${p.specs.battery} mAh`, best: 'max' },
  { label: 'Display', get: (p) => p.specs.display, show: (p) => p.specs.display, best: null },
  { label: 'Processor', get: (p) => p.specs.processor, show: (p) => p.specs.processor, best: null },
  { label: 'Camera', get: (p) => p.specs.camera, show: (p) => p.specs.camera, best: null },
  { label: 'Colors', get: (p) => p.colors.join(), show: (p) => p.colors.join(', '), best: null },
]

export default function Compare() {
  const { ids, toggleCompare, clearCompare } = useCompare()
  const { addToCart } = useCart()

  const selected = ids
    .map((id) => phones.find((p) => p.id === id))
    .filter(Boolean)

  const available = phones.filter((p) => !ids.includes(p.id))

  const isBest = (row, phone) => {
    if (!row.best || selected.length < 2) return false

    const values = selected.map(row.get)

    if (values.every((value) => value === values[0])) return false

    const target =
      row.best === 'min' ? Math.min(...values) : Math.max(...values)

    return row.get(phone) === target
  }

  const picker = ids.length < 3 && (
    <select
      value=""
      onChange={(e) => {
        if (e.target.value) toggleCompare(Number(e.target.value))
      }}
      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100 sm:w-auto"
    >
      <option value="">+ Add a phone to compare</option>
      {available.map((phone) => (
        <option key={phone.id} value={phone.id}>
          {phone.brand} {phone.name}
        </option>
      ))}
    </select>
  )

  if (selected.length === 0) {
    return (
      <div className="min-h-[75vh] bg-slate-50 px-4 py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
            <ArrowLeftRight size={36} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
            Compare your favourite phones
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
            Choose your favourite smartphones and compare their prices,
            specifications, ratings and features side by side.
          </p>

          <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            {picker}

            <Link
              to="/phones"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              <Smartphone size={17} />
              Browse Phones
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
              <ArrowLeftRight size={14} />
              SMART COMPARISON
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Compare Phones
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Compare specifications, prices and features to find the right
              smartphone for your needs.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            {picker}

            <button
              onClick={clearCompare}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-red-600"
            >
              <Trash2 size={15} />
              Clear comparison
            </button>
          </div>
        </div>

        {/* Comparison info */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Smartphone size={19} />
            </div>

            <div>
              <p className="text-sm font-bold text-ink-900">
                {selected.length} {selected.length === 1 ? 'Phone' : 'Phones'} Selected
              </p>
              <p className="text-xs text-slate-500">
                You can compare up to 3 smartphones.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-green-700">
            <Trophy size={15} />
            Green highlights indicate the best value
          </div>
        </div>

        {selected.length === 1 && (
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800">
            <Plus size={18} className="mt-0.5 shrink-0" />
            <p>
              Add at least one more phone to see which smartphone offers the
              best specifications and value.
            </p>
          </div>
        )}

        {/* Comparison table */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[190]der-collapse text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 z-20 w-40 border-b border-slate-200 bg-slate-50 p-5 text-left align-top">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Specifications
                    </span>
                  </th>

                  {selected.map((phone) => (
                    <th
                      key={phone.id}
                      className="relative min-w-[55] border-b border-l border-slate-200 bg-white p-5 text-center align-top"
                    >
                      <button
                        onClick={() => toggleCompare(phone.id)}
                        title="Remove phone"
                        className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <X size={16} />
                      </button>

                      <Link to={`/phones/${phone.id}`} className="block">
                        <div className="flex h-40 items-center justify-center rounded-2xl bg-slate-50 p-4 transition hover:bg-brand-50/50">
                          <img
                            src={phone.image}
                            alt={phone.name}
                            className="h-full max-w-full object-contain transition duration-300 hover:scale-105"
                          />
                        </div>

                        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-brand-600">
                          {phone.brand}
                        </p>

                        <p className="mt-1 text-base font-extrabold text-ink-900 transition hover:text-brand-600">
                          {phone.name}
                        </p>
                      </Link>

                      <p className="mt-2 text-lg font-extrabold text-ink-900">
                        {formatPrice(phone.price)}
                      </p>

                      <button
                        onClick={() => addToCart(phone, phone.colors[0])}
                        className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-700"
                      >
                        <ShoppingCart size={14} />
                        Add to Cart
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.label}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                  >
                    <td className={`sticky left-0 z-10 border-r border-slate-100 p-5 font-bold text-slate-700 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                    }`}>
                      {row.label}
                    </td>

                    {selected.map((phone) => {
                      const best = isBest(row, phone)

                      return (
                        <td
                          key={phone.id}
                          className={`border-l border-slate-100 p-5 text-center ${
                            best
                              ? 'bg-green-50 font-bold text-green-700'
                              : 'text-slate-600'
                          }`}
                        >
                          <span className="inline-flex items-center justify-center gap-1.5">
                            {row.show(phone)}
                            {best && (
                              <Trophy
                                size={14}
                                className="shrink-0 text-green-600"
                              />
                            )}
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-400">
          <Check size={15} className="mt-0.5 shrink-0 text-green-600" />
          <p>
            Comparison highlights are based on numerical specifications.
            Choose the phone that best matches your budget and requirements.
          </p>
        </div>

      </div>
    </div>
  )
}

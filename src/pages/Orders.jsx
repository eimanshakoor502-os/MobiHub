
import { Link, Navigate } from 'react-router-dom'
import {
  PackageOpen,
  ArrowRight,
  ShoppingBag,
  CalendarDays,
  Package,
  ChevronRight
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../utils/format'

export default function Orders() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" state={{ from: '/orders' }} replace />
  }

  let orders = []

  try {
    const all = JSON.parse(localStorage.getItem('mobihub_orders')) || []
    orders = all
      .filter((o) => o.userEmail === user.email)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  } catch {
    orders = []
  }

  const getStatusStyle = (status) => {
    const value = status?.toLowerCase()

    if (value?.includes('deliver')) {
      return 'bg-green-50 text-green-700 ring-green-100'
    }

    if (value?.includes('cancel')) {
      return 'bg-red-50 text-red-700 ring-red-100'
    }

    return 'bg-blue-50 text-blue-700 ring-blue-100'
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">

        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            Your account
          </p>

          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                My Orders
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Track and manage your MobiHub purchases.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-xs text-slate-500">Total orders</p>
              <p className="mt-1 text-2xl font-extrabold text-ink-900">
                {orders.length}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <ShoppingBag size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Signed in as</p>
              <p className="truncate text-sm font-semibold text-ink-900">
                {user.email}
              </p>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
              <PackageOpen size={38} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-ink-900">
              No orders yet
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your order history will appear here once you make your first purchase.
            </p>

            <Link
              to="/phones"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              Start Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <div
                key={o.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Order ID
                    </p>
                    <p className="mt-1 font-bold text-ink-900">
                      #{o.id}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(o.status)}`}>
                      {o.status || 'Processing'}
                    </span>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <CalendarDays size={14} />
                      {new Date(o.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-5 sm:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-ink-900">
                        Order items
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {o.items.reduce((n, i) => n + i.qty, 0)} item(s) in this order
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-500">Order total</p>
                      <p className="mt-1 text-xl font-extrabold text-ink-900">
                        {formatPrice(o.total)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
                    {o.items.map((item) => (
                      <div
                        key={item.key}
                        className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-2"
                        title={`${item.name} x${item.qty}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink-900 px-1 text-[10px] font-bold text-white">
                          {item.qty}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Package size={15} />
                      Order information and delivery details
                    </div>

                    <Link
                      to={`/order-success/${o.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition hover:text-brand-700"
                    >
                      View details
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink-900 px-5 py-5 text-white sm:px-6">
          <div>
            <p className="font-bold">Looking for something new?</p>
            <p className="mt-1 text-xs text-slate-300">
              Explore the latest smartphones at MobiHub.
            </p>
          </div>

          <Link
            to="/phones"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-ink-900 transition hover:bg-brand-50"
          >
            Explore Phones
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  )
}

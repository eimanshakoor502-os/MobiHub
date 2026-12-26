
import { Link, useParams } from 'react-router-dom'
import {
  CheckCircle2,
  PackageSearch,
  Package,
  Truck,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  MapPin,
  CreditCard,
  CalendarDays,
  Copy
} from 'lucide-react'
import { formatPrice } from '../utils/format'

const paymentLabels = {
  cod: 'Cash on Delivery',
  card: 'Debit / Credit Card (demo)',
  wallet: 'JazzCash / Easypaisa (demo)',
}

export default function OrderSuccess() {
  const { id } = useParams()

  let order = null

  try {
    const orders = JSON.parse(localStorage.getItem('mobihub_orders')) || []
    order = orders.find((o) => o.id === id) || null
  } catch {
    order = null
  }

  if (!order) {
    return (
      <div className="min-h-[75vh] bg-slate-50 px-4 py-16">
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
            <PackageSearch size={36} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-ink-900">
            Order Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            We couldn't find this order. It may have been removed from your browser storage.
          </p>

          <Link
            to="/"
            className="mt-7 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            Go to Home
          </Link>
        </div>
      </div>
    )
  }

  const date = new Date(order.date)

  const formattedDate = date.toLocaleString('en-PK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  const copyOrderId = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(order.id)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Success Header */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-ink-900 px-6 py-10 text-center text-white sm:px-10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500/15">
              <CheckCircle2 size={48} className="text-green-400" />
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-green-400">
              Order Confirmed
            </p>

            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Thank You!
            </h1>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-300">
              Your order has been successfully placed. We're excited to get
              your new purchase ready.
            </p>

            <div className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3">
              <span className="text-xs text-slate-300">
                Order ID:
              </span>

              <span className="text-sm font-bold tracking-wide text-white">
                #{order.id}
              </span>

              <button
                onClick={copyOrderId}
                title="Copy order ID"
                className="ml-1 rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>

          {/* Progress */}
          <div className="grid grid-cols-3 gap-2 border-b border-slate-100 px-4 py-6 sm:px-10">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 size={21} />
              </div>
              <p className="text-xs font-bold text-ink-900">
                Order Placed
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <Package size={21} />
              </div>
              <p className="text-xs font-bold text-slate-500">
                Processing
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <Truck size={21} />
              </div>
              <p className="text-xs font-bold text-slate-400">
                Delivery
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8">

            {/* Order Information */}
            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin size={18} />
                  </div>

                  <h2 className="font-extrabold text-ink-900">
                    Delivery Details
                  </h2>
                </div>

                <p className="text-sm font-bold text-ink-900">
                  {order.customer.name}
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {order.customer.address}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {order.customer.city}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {order.customer.phone}
                </p>

                <p className="mt-1 break-all text-sm text-slate-500">
                  {order.customer.email}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <CreditCard size={18} />
                  </div>

                  <h2 className="font-extrabold text-ink-900">
                    Order Information
                  </h2>
                </div>

                <p className="text-xs font-medium text-slate-400">
                  Payment Method
                </p>

                <p className="mt-1 text-sm font-bold text-ink-900">
                  {paymentLabels[order.payment] || order.payment}
                </p>

                <p className="mt-4 text-xs font-medium text-slate-400">
                  Order Status
                </p>

                <span className="mt-1 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                  {order.status}
                </span>

                <p className="mt-4 text-xs font-medium text-slate-400">
                  Order Date
                </p>

                <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                  <CalendarDays size={15} />
                  {formattedDate}
                </div>
              </div>
            </div>

            {/* Ordered Products */}
            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-lg font-extrabold text-ink-900">
                  Ordered Products
                </h2>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  {order.items.reduce((sum, item) => sum + item.qty, 0)} Items
                </span>
              </div>

              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200">
                {order.items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 p-4 sm:gap-5"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-ink-900">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Qty: {item.qty}
                        {item.color ? ` · ${item.color}` : ''}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {formatPrice(item.price)} / unit
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-extrabold text-ink-900">
                      {formatPrice(item.price * item.qty)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="mt-6 ml-auto max-w-sm rounded-2xl bg-slate-50 p-5">
              <h2 className="mb-4 font-extrabold text-ink-900">
                Payment Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold text-ink-900">
                    {formatPrice(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Delivery</span>
                  <span className={`font-semibold ${order.delivery === 0 ? 'text-green-600' : 'text-ink-900'}`}>
                    {order.delivery === 0 ? 'FREE' : formatPrice(order.delivery)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-slate-200 pt-4 text-base">
                  <span className="font-bold text-ink-900">
                    Total Paid / Due
                  </span>

                  <span className="font-extrabold text-brand-600">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Demo Notice */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-green-100 bg-green-50 p-4">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-green-600" />

              <p className="text-xs leading-5 text-green-800">
                Your order has been saved successfully in this demo store.
                No real payment or delivery confirmation has been processed.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/phones"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
          >
            <ShoppingBag size={17} />
            Continue Shopping
            <ArrowRight size={16} />
          </Link>

          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-bold text-slate-700 transition hover:border-brand-600 hover:text-brand-600"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

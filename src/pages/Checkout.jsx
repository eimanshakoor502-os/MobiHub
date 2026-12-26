
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Banknote,
  CreditCard,
  Smartphone,
  ShoppingBag,
  ShieldCheck,
  Truck,
  ArrowLeft,
  LockKeyhole,
  CheckCircle2
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import { useAuth } from '../context/AuthContext'

const cities = [
  'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan',
  'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Bahawalpur', 'Other',
]

const payments = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    text: 'Pay when you receive your order',
    icon: Banknote,
  },
  {
    id: 'card',
    label: 'Debit / Credit Card',
    text: 'Demo mode, no real payment',
    icon: CreditCard,
  },
  {
    id: 'wallet',
    label: 'JazzCash / Easypaisa',
    text: 'Demo mode, no real payment',
    icon: Smartphone,
  },
]

const initialForm = {
  name: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  notes: '',
  payment: 'cod',
}

function validate(f) {
  const e = {}

  if (f.name.trim().length < 3) {
    e.name = 'Please enter your full name'
  }

  if (!/^(\+92|0)3\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) {
    e.phone = 'Enter a valid mobile number, e.g. 03001234567'
  }

  if (!/^\S+@\S+\.\S+$/.test(f.email)) {
    e.email = 'Enter a valid email address'
  }

  if (!f.city) {
    e.city = 'Please select your city'
  }

  if (f.address.trim().length < 10) {
    e.address = 'Please enter your complete address'
  }

  return e
}

const inputClass = (error) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-200'
  }`

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      {children}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    ...initialForm,
    name: user?.name || '',
    email: user?.email || '',
  })

  const [errors, setErrors] = useState({})

  const set = (key) => (e) => {
    const value = e.target.value

    setForm((prev) => ({
      ...prev,
      [key]: value,
    }))

    setErrors((prev) => ({
      ...prev,
      [key]: undefined,
    }))
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[75vh] bg-slate-50 px-4 py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
            <ShoppingBag size={36} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-ink-900">
            Nothing to checkout
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Your shopping cart is currently empty.
          </p>

          <Link
            to="/phones"
            className="mt-7 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            Browse Phones
          </Link>
        </div>
      </div>
    )
  }

  const delivery = totalPrice > 50000 ? 0 : 500
  const total = totalPrice + delivery

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = validate(form)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const order = {
      id: 'MH' + Date.now().toString().slice(-8),
      date: new Date().toISOString(),
      items,
      subtotal: totalPrice,
      delivery,
      total,
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        city: form.city,
        address: form.address.trim(),
        notes: form.notes.trim(),
      },
      payment: form.payment,
      status: 'Processing',
      userEmail: user?.email || null,
    }

    let orders = []

    try {
      orders = JSON.parse(localStorage.getItem('mobihub_orders')) || []
    } catch {
      orders = []
    }

    localStorage.setItem(
      'mobihub_orders',
      JSON.stringify([order, ...orders])
    )

    navigate(`/order-success/${order.id}`)
    clearCart()
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/cart"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand-600"
          >
            <ArrowLeft size={16} />
            Back to cart
          </Link>

          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
            <LockKeyhole size={13} />
            SECURE CHECKOUT
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Complete Your Order
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Enter your delivery details and choose your preferred payment method.
          </p>
        </div>

        {/* Checkout Steps */}
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-green-600">
            <CheckCircle2 size={19} />
            Shopping Cart
          </div>

          <div className="h-px w-8 bg-slate-200" />

          <div className="flex items-center gap-2 text-sm font-bold text-brand-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs text-white">
              2
            </span>
            Checkout
          </div>

          <div className="h-px w-8 bg-slate-200" />

          <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs">
              3
            </span>
            Confirmation
          </div>
        </div>

        {hasErrors && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            Please fix the highlighted fields below before placing your order.
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid items-start gap-6 lg:grid-cols-3"
        >

          {/* Left: Customer Information */}
          <div className="space-y-6 lg:col-span-2">

            {/* Shipping Details */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Truck size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-ink-900">
                    Shipping Details
                  </h2>
                  <p className="text-xs text-slate-500">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name *" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Enter your full name"
                    className={inputClass(errors.name)}
                  />
                </Field>

                <Field label="Mobile Number *" error={errors.phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="03001234567"
                    className={inputClass(errors.phone)}
                  />
                </Field>

                <Field label="Email Address *" error={errors.email}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@example.com"
                    className={inputClass(errors.email)}
                  />
                </Field>

                <Field label="City *" error={errors.city}>
                  <select
                    value={form.city}
                    onChange={set('city')}
                    className={inputClass(errors.city)}
                  >
                    <option value="">Select your city</option>

                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Complete Address *" error={errors.address}>
                    <textarea
                      rows={3}
                      value={form.address}
                      onChange={set('address')}
                      placeholder="House number, street, area and nearby landmark"
                      className={`${inputClass(errors.address)} resize-none`}
                    />
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Order Notes (Optional)">
                    <input
                      type="text"
                      value={form.notes}
                      onChange={set('notes')}
                      placeholder="Any special delivery instructions?"
                      className={inputClass(false)}
                    />
                  </Field>
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <CreditCard size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-ink-900">
                    Payment Method
                  </h2>
                  <p className="text-xs text-slate-500">
                    Select how you want to pay.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {payments.map(({ id, label, text, icon: Icon }) => (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition ${
                      form.payment === id
                        ? 'border-brand-600 bg-brand-50 ring-1 ring-brand-600'
                        : 'border-slate-200 hover:border-brand-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={id}
                      checked={form.payment === id}
                      onChange={set('payment')}
                      className="h-4 w-4 accent-brand-600"
                    />

                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      form.payment === id
                        ? 'bg-white text-brand-600'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-ink-900">
                        {label}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {text}
                      </p>
                    </div>

                    {form.payment === id && (
                      <CheckCircle2 size={19} className="shrink-0 text-brand-600" />
                    )}
                  </label>
                ))}
              </div>

              <p className="mt-4 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-500">
                This is a frontend demo. No actual card or wallet payment will be processed.
              </p>
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24 sm:p-6">
            <h2 className="text-xl font-extrabold text-ink-900">
              Order Summary
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review your items before placing the order.
            </p>

            {/* Items */}
            <div className="mt-6 max-h-72 space-y-4 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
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

                    <p className="mt-1 text-xs font-semibold text-brand-600">
                      {formatPrice(item.price * item.qty)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-semibold text-ink-900">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Delivery</span>
                <span className={`font-semibold ${delivery === 0 ? 'text-green-600' : 'text-ink-900'}`}>
                  {delivery === 0 ? 'FREE' : formatPrice(delivery)}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <span className="font-bold text-ink-900">
                Total Amount
              </span>

              <span className="text-xl font-extrabold text-ink-900">
                {formatPrice(total)}
              </span>
            </div>

            {/* Place Order */}
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
            >
              <LockKeyhole size={16} />
              Place Order
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-slate-400">
              Demo store · No real payment is taken.
            </p>

            <div className="mt-5 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs font-medium text-slate-500">
              <ShieldCheck size={17} className="text-green-600" />
              Safe and secure demo checkout
            </div>

            <Link
              to="/cart"
              className="mt-4 block text-center text-sm font-semibold text-brand-600 transition hover:text-brand-700"
            >
              Back to Shopping Cart
            </Link>
          </aside>
        </form>
      </div>
    </div>
  )
}

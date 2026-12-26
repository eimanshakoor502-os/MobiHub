
import { Link } from 'react-router-dom'
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  ShoppingCart
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function Cart() {
  const {
    items,
    removeFromCart,
    updateQty,
    clearCart,
    totalPrice
  } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-[75vh] bg-slate-50 px-4 py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-50 text-brand-600">
            <ShoppingBag size={36} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
            Your cart is empty
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
            You haven't added anything to your cart yet. Explore our collection
            and find your next favourite smartphone.
          </p>

          <Link
            to="/phones"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            <ShoppingCart size={17} />
            Start Shopping
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  const delivery = totalPrice > 50000 ? 0 : 500
  const total = totalPrice + delivery

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700">
              <ShoppingBag size={14} />
              YOUR SHOPPING BAG
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Shopping Cart
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Review your items and get ready for checkout.
            </p>
          </div>

          <button
            onClick={clearCart}
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-slate-500 transition hover:text-red-600 sm:self-auto"
          >
            <Trash2 size={16} />
            Clear cart
          </button>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3">

          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <h2 className="font-bold text-ink-900">
                Your Items
              </h2>

              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                {items.reduce((sum, item) => sum + item.qty, 0)} Items
              </span>
            </div>

            {items.map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-5"
              >
                {/* Product Image */}
                <Link
                  to={`/phones/${item.id}`}
                  className="flex h-32 w-full shrink-0 items-center justify-center rounded-2xl bg-slate-50 p-4 sm:h-32 sm:w-32"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full max-w-full object-contain transition duration-300 hover:scale-105"
                  />
                </Link>

                {/* Product Details */}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    {item.brand}
                  </p>

                  <Link
                    to={`/phones/${item.id}`}
                    className="mt-1 block text-base font-extrabold text-ink-900 transition hover:text-brand-600"
                  >
                    {item.name}
                  </Link>

                  {item.color && (
                    <p className="mt-1 text-sm text-slate-500">
                      Color: {item.color}
                    </p>
                  )}

                  <p className="mt-2 text-sm font-bold text-ink-900">
                    {formatPrice(item.price)}
                    <span className="ml-1 font-normal text-slate-400">
                      / unit
                    </span>
                  </p>

                  {/* Quantity */}
                  <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-slate-200 p-1">
                    <button
                      onClick={() => updateQty(item.key, item.qty - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-brand-600"
                    >
                      <Minus size={15} />
                    </button>

                    <span className="w-6 text-center text-sm font-bold text-ink-900">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => updateQty(item.key, item.qty + 1)}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-brand-600"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                {/* Price and Remove */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-3 sm:h-full sm:flex-col sm:items-end sm:justify-between sm:border-0 sm:pt-0">
                  <button
                    onClick={() => removeFromCart(item.key)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-red-600"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>

                  <div className="text-right">
                    <p className="text-xs text-slate-400">Item total</p>
                    <p className="mt-1 text-base font-extrabold text-ink-900">
                      {formatPrice(item.price * item.qty)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <Link
              to="/phones"
              className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-brand-600 transition hover:text-brand-700"
            >
              <ArrowRight className="rotate-180" size={16} />
              Continue shopping
            </Link>
          </div>

          {/* Order Summary */}
          <aside className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-ink-900">
              Order Summary
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Check your order total before checkout.
            </p>

            <div className="mt-6 space-y-4 border-b border-slate-100 pb-5 text-sm">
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

            <div className="flex items-center justify-between gap-3 py-5">
              <span className="font-bold text-ink-900">
                Total Amount
              </span>
              <span className="text-xl font-extrabold text-ink-900">
                {formatPrice(total)}
              </span>
            </div>

            {/* Delivery Offer */}
            <div className="rounded-2xl bg-brand-50 p-4">
              <div className="flex items-center gap-2 text-brand-700">
                <Truck size={18} />
                <p className="text-sm font-bold">
                  Free Delivery Available
                </p>
              </div>

              <p className="mt-1 text-xs leading-5 text-brand-700/80">
                Free delivery on orders above Rs. 50,000.
                {delivery > 0 && ` Add ${formatPrice(50001 - totalPrice)} more to qualify.`}
                {delivery === 0 && ' Your order qualifies for free delivery!'}
              </p>
            </div>

            <Link
              to="/checkout"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
            >
              Proceed to Checkout
              <ArrowRight size={17} />
            </Link>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={16} className="text-green-600" />
              Secure demo checkout
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

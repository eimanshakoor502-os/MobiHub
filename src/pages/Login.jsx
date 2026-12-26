
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Smartphone,
  ShieldCheck,
  Truck,
  Headphones,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const empty = { name: '', email: '', password: '', confirm: '' }

const inputClass = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-slate-400 focus:border-brand-600 focus:ring-4 focus:ring-brand-50 ${
    err ? 'border-red-400' : 'border-slate-200'
  }`

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-ink-900">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  )
}

export default function Login() {
  const { login, signup } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/'

  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const isSignup = mode === 'signup'

  const switchMode = (m) => {
    setMode(m)
    setForm(empty)
    setErrors({})
    setServerError('')
    setShowPassword(false)
    setShowConfirm(false)
  }

  const set = (key) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setServerError('')
  }

  const validate = () => {
    const e = {}

    if (isSignup && form.name.trim().length < 3) {
      e.name = 'Please enter your full name'
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      e.email = 'Enter a valid email address'
    }

    if (form.password.length < 6) {
      e.password = 'Password must be at least 6 characters'
    }

    if (isSignup && form.confirm !== form.password) {
      e.confirm = 'Passwords do not match'
    }

    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const found = validate()
    setErrors(found)

    if (Object.keys(found).length > 0) return

    const result = isSignup
      ? signup({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password
        })
      : login({
          email: form.email.trim(),
          password: form.password
        })

    if (!result.ok) {
      setServerError(result.error)
      return
    }

    navigate(redirectTo, { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2">

        {/* Left information panel */}
        <div className="relative hidden overflow-hidden bg-ink-900 p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600">
                <Smartphone size={23} />
              </span>
              <span className="text-2xl font-extrabold tracking-tight">
                Mobi<span className="text-blue-400">Hub</span>
              </span>
            </Link>

            <div className="mt-24 max-w-md">
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-200">
                YOUR SMARTPHONE DESTINATION
              </span>

              <h2 className="mt-6 text-4xl font-extrabold leading-tight xl:text-5xl">
                Technology that
                <span className="block text-blue-400">moves with you.</span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                Discover the latest smartphones, compare your favourites
                and enjoy a smarter shopping experience with MobiHub.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-16 space-y-5">
            {[
              [ShieldCheck, 'Secure shopping', 'A simple and reliable demo checkout experience.'],
              [Truck, 'Easy order tracking', 'Keep your purchases organised in one place.'],
              [Headphones, 'Customer focused', 'A clean shopping experience across devices.']
            ].map(([Icon, title, description]) => (
              <div key={title} className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-blue-300">
                  <Icon size={21} />
                </div>
                <div>
                  <p className="text-sm font-bold">{title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="relative z-10 mt-12 text-xs text-slate-500">
            © 2026 MobiHub. Demo shopping experience.
          </p>
        </div>

        {/* Right form panel */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-16">
          <div className="w-full max-w-md">

            <Link to="/" className="mb-10 inline-flex items-center gap-2 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Smartphone size={21} />
              </span>
              <span className="text-xl font-extrabold text-ink-900">
                Mobi<span className="text-brand-600">Hub</span>
              </span>
            </Link>

            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                {isSignup ? 'Get started' : 'Welcome to MobiHub'}
              </p>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900">
                {isSignup ? 'Create your account' : 'Welcome back'}
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {isSignup
                  ? 'Create an account and start exploring your favourite devices.'
                  : 'Sign in to access your account and manage your orders.'}
              </p>
            </div>

            {/* Login / Signup tabs */}
            <div className="mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              {[['login', 'Login'], ['signup', 'Sign Up']].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => switchMode(id)}
                  className={`rounded-lg py-2.5 text-sm font-bold transition ${
                    mode === id
                      ? 'bg-white text-brand-600 shadow-sm'
                      : 'text-slate-500 hover:text-ink-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {serverError && (
              <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">

              {isSignup && (
                <Field label="Full Name" error={errors.name}>
                  <input
                    type="text"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={inputClass(errors.name)}
                  />
                </Field>
              )}

              <Field label="Email Address" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={inputClass(errors.email)}
                />
              </Field>

              <Field label="Password" error={errors.password}>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={set('password')}
                    placeholder="Enter your password"
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    className={`${inputClass(errors.password)} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-brand-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </Field>

              {isSignup && (
                <Field label="Confirm Password" error={errors.confirm}>
                  <div className="relative">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={form.confirm}
                      onChange={set('confirm')}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                      className={`${inputClass(errors.confirm)} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-brand-600"
                      aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </Field>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-brand-600/30"
              >
                {isSignup ? 'Create Account' : 'Sign In'}
                <ArrowRight size={17} />
              </button>
            </form>

            <div className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-3">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-green-600" />
              <p className="text-xs leading-5 text-slate-500">
                Demo mode: accounts are stored only in this browser. This is not a production authentication system.
              </p>
            </div>

            <Link
              to="/"
              className="mt-6 block text-center text-sm font-semibold text-slate-500 transition hover:text-brand-600"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

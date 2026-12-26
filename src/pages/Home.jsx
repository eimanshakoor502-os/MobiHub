
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Truck,
  Headphones,
  Zap,
  Star,
  ShoppingBag,
  GitCompareArrows,
  Sparkles,
  Mail,
} from 'lucide-react'

import phones from '../data/phones.json'
import accessories from '../data/accessories.json'
import PhoneCard from '../components/PhoneCard'

const ticker = [
  '100% Genuine Products',
  'Fast & Secure Checkout',
  'Latest Smartphones',
  'Great Deals Every Day',
]

const why = [
  {
    icon: ShieldCheck,
    title: '100% Genuine',
    description: 'Shop authentic smartphones and accessories with confidence.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Get your favourite tech delivered right to your doorstep.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'We are here to help you make the right choice.',
  },
  {
    icon: Zap,
    title: 'Best Deals',
    description: 'Discover great prices on popular devices and accessories.',
  },
]

const brandList = [
  { name: 'Apple', label: 'Premium innovation', color: 'bg-gray-100' },
  { name: 'Samsung', label: 'Powerful technology', color: 'bg-blue-50' },
  { name: 'Xiaomi', label: 'Smart value', color: 'bg-orange-50' },
  { name: 'Infinix', label: 'Made for you', color: 'bg-green-50' },
  { name: 'Oppo', label: 'Capture every moment', color: 'bg-emerald-50' },
  { name: 'Vivo', label: 'Style meets technology', color: 'bg-purple-50' },
]

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

function useCountdown() {
  const [time, setTime] = useState({
    hours: 8,
    minutes: 24,
    seconds: 59,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((current) => {
        let { hours, minutes, seconds } = current

        if (seconds > 0) {
          seconds -= 1
        } else if (minutes > 0) {
          minutes -= 1
          seconds = 59
        } else if (hours > 0) {
          hours -= 1
          minutes = 59
          seconds = 59
        } else {
          hours = 8
          minutes = 24
          seconds = 59
        }

        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return time
}

function SectionHeading({ eyebrow, title, description, link, linkText }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-brand-600">
            {eyebrow}
          </p>
        )}

        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
          {title}
        </h2>

        {description && (
          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
            {description}
          </p>
        )}
      </div>

      {link && (
        <Link
          to={link}
          className="inline-flex w-fit items-center gap-2 text-sm font-bold text-brand-600 transition hover:gap-3"
        >
          {linkText || 'View all'}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  )
}

export default function Home() {
  const countdown = useCountdown()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const featuredPhones = phones.slice(0, 4)
  const recommendedPhones = phones.slice(4, 8)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return

    setSubscribed(true)
    setEmail('')
  }

  return (
    <main className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-50">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-blue-100 opacity-50 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-indigo-100 opacity-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
            className="relative z-10"
          >
            <motion.div variants={fade}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-brand-700 shadow-sm">
                <Sparkles size={14} />
                YOUR SMARTER TECH DESTINATION
              </span>
            </motion.div>

            <motion.h1
              variants={fade}
              className="mt-7 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
            >
              Find the phone that
              <span className="block text-brand-600">
                fits your life.
              </span>
            </motion.h1>

            <motion.p
              variants={fade}
              className="mt-6 max-w-lg text-base leading-8 text-gray-500 sm:text-lg"
            >
              Discover the latest smartphones, compare your favourite devices,
              and find the perfect tech for your everyday life.
            </motion.p>

            <motion.div variants={fade} className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/phones"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/20 transition hover:-translate-y-1 hover:bg-brand-700"
              >
                Explore Phones
                <ArrowUpRight size={17} />
              </Link>

              <Link
                to="/compare"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-ink-900 transition hover:-translate-y-1 hover:border-brand-300 hover:text-brand-600"
              >
                <GitCompareArrows size={17} />
                Compare Phones
              </Link>
            </motion.div>

            <motion.div
              variants={fade}
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                <Check size={17} className="text-green-600" />
                Genuine Products
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                <Check size={17} className="text-green-600" />
                Secure Shopping
              </div>
            </motion.div>
          </motion.div>

          {/* HERO IMAGE - STATIC BACKGROUND, ANIMATED PHONE */}
          <div className="relative flex min-h-[100] items-center justify-center sm:min-h-[125]">

            <div className="absolute h-72 w-72 rounded-full bg-linear-to-br from-blue-100 via-indigo-50 to-blue-200 shadow-inner sm:h-96 sm:w-96">
              <div className="absolute inset-5 rounded-full border border-white" />
              <div className="absolute inset-10 rounded-full border border-blue-200" />
            </div>

            <motion.img
              src="/images/hero-phone.jpg"
              alt="Featured smartphone"
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: [0, -10, 0],
              }}
              transition={{
                opacity: { duration: 0.8 },
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              className="relative z-10 h-80 w-full object-contain drop-shadow-2xl sm:h-96"
            />

            <div className="absolute bottom-3 right-0 z-20 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-lg sm:bottom-8">
              <p className="text-xs font-medium text-gray-500">
                Your next upgrade
              </p>
              <p className="mt-1 text-sm font-extrabold text-ink-900">
                Starts right here.
              </p>
            </div>

            <div className="absolute left-0 top-10 z-20 rounded-xl border border-gray-100 bg-white p-3 shadow-lg sm:left-2 sm:top-16">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-blue-50 p-2 text-brand-600">
                  <Star size={17} fill="currentColor" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink-900">Top Picks</p>
                  <p className="text-xs text-gray-500">Explore devices</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FLASH DEALS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-600 opacity-20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-blue-300">
                <Zap size={17} fill="currentColor" />
                LIMITED TIME OFFERS
              </div>

              <h2 className="text-3xl font-extrabold sm:text-4xl">
                Flash Deals
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-gray-300">
                Don't miss your chance to explore exciting smartphone deals.
              </p>

              <Link
                to="/phones"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-ink-900 transition hover:bg-blue-50"
              >
                Shop Deals
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="flex gap-3 sm:gap-4">
              {[
                { label: 'HOURS', value: countdown.hours },
                { label: 'MINUTES', value: countdown.minutes },
                { label: 'SECONDS', value: countdown.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="min-w-[18.75] rounded-2xl border border-white/10 bg-white/10 px-3 py-4 text-center sm:min-w-[22.5] sm:px-5"
                >
                  <p className="text-3xl font-extrabold tabular-nums sm:text-4xl">
                    {String(item.value).padStart(2, '0')}
                  </p>
                  <p className="mt-2 text-xs font-bold tracking-widest text-gray-300">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-y border-gray-100 bg-white py-5">
        <div className="flex w-max animate-marquee">
          {[...ticker, ...ticker, ...ticker].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="mx-8 flex items-center gap-3 whitespace-nowrap text-sm font-bold text-gray-500"
            >
              <span className="h-2 w-2 rounded-full bg-brand-600" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* SHOP BY BRAND */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore your favourites"
          title="Shop by brand"
          description="Discover smartphones from the brands you know and love."
          link="/phones"
          linkText="All phones"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brandList.map((brand) => (
            <Link
              key={brand.name}
              to={`/phones?brand=${encodeURIComponent(brand.name)}`}
              className={`group rounded-2xl ${brand.color} p-5 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold text-ink-900 shadow-sm transition group-hover:scale-110">
                {brand.name.charAt(0)}
              </div>

              <h3 className="mt-4 font-extrabold text-ink-900">
                {brand.name}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {brand.label}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* TRENDING PHONES */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular right now"
            title="Trending smartphones"
            description="Take a look at some of the most popular devices in our collection."
            link="/phones"
            linkText="View all phones"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPhones.map((phone) => (
              <PhoneCard key={phone.id} phone={phone} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMOTIONAL CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">

          <div className="group relative overflow-hidden rounded-3xl bg-blue-50 p-7 sm:p-10">
            <div className="relative z-10 max-w-xs">
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
                Make the right choice
              </span>

              <h3 className="mt-4 text-3xl font-extrabold leading-tight text-ink-900">
                Compare before you buy.
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Compare specifications, prices and features side by side.
              </p>

              <Link
                to="/compare"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                Compare Phones
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <GitCompareArrows
              size={150}
              strokeWidth={0.8}
              className="absolute -bottom-7 -right-5 text-brand-600 opacity-10 transition duration-500 group-hover:scale-110"
            />
          </div>

          <div className="group relative overflow-hidden rounded-3xl bg-emerald-50 p-7 sm:p-10">
            <div className="relative z-10 max-w-xs">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Complete your setup
              </span>

              <h3 className="mt-4 text-3xl font-extrabold leading-tight text-ink-900">
                Accessories that fit your style.
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Find chargers, earbuds, cases and everyday essentials.
              </p>

              <Link
                to="/accessories"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ink-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                Explore Accessories
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <ShoppingBag
              size={150}
              strokeWidth={0.8}
              className="absolute -bottom-7 -right-5 text-emerald-700 opacity-10 transition duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </section>

      {/* WHY MOBIHUB */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">
              The MobiHub difference
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              Shopping made smarter.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Everything you need for a smooth and confident shopping experience.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((item) => {
              const Icon = item.icon

              return (
                <div key={item.title} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-brand-600">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 font-extrabold text-ink-900">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-ink-900 px-6 py-10 text-white sm:grid-cols-4 sm:px-10">
          {[
            { value: `${phones.length}+`, label: 'Smartphones' },
            { value: `${accessories.length}+`, label: 'Accessories' },
            { value: '6+', label: 'Popular Brands' },
            { value: '24/7', label: 'Online Shopping' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-medium text-gray-400 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RECOMMENDED PHONES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Picked for you"
          title="You might also like"
          description="Explore more devices from our smartphone collection."
          link="/phones"
          linkText="Explore collection"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedPhones.map((phone) => (
            <PhoneCard key={phone.id} phone={phone} />
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-brand-600">
            <Mail size={25} />
          </div>

          <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-brand-600">
            Stay in the loop
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Get the latest tech updates.
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-500">
            Subscribe to hear about new arrivals, exciting deals and the latest
            smartphone trends.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-7 flex max-w-md items-center justify-center gap-2 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-bold text-green-700">
              <Check size={18} />
              Thanks for subscribing!
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-5 py-3.5 text-sm text-ink-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
              />

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                Subscribe
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </section>

    </main>
  )
}

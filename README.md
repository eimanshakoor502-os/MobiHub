# MobiHub - Mobile Phone Shop

A complete frontend e-commerce website for smartphones and accessories, built as Internship Project #02.
No backend is needed: all data comes from local JSON files and the browser's LocalStorage.

**Live demo:** https://mobihub-sigma.vercel.app

## Features

- Home page with hero, brand tiles, trending phones, flash-deal timer and newsletter
- Brand-wise phone listings with search, sorting, and filters (brand, price range, RAM, storage)
- Phone detail page with specifications, colors, quantity, Add to Cart and Buy Now
- Side-by-side comparison of up to 3 phones, with the best value highlighted
- Accessories section with categories, search, and sorting
- Shopping cart with quantity controls and price summary (saved in LocalStorage)
- Checkout / order form with validation and payment options (demo mode)
- Order confirmation page and My Orders history
- Login / Signup in demo mode (accounts stored in the browser only)
- Smooth animations, responsive layout, and a custom 404 page

## Tech Stack

React, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router, LocalStorage, deployed on Vercel.

## Run Locally

    npm install
    npm run dev

Build for production: `npm run build`

## Project Structure

    src/
      components/   Navbar, Footer, PhoneCard, Reveal, CountUp
      context/      Cart, Compare, Auth
      data/         phones.json, accessories.json
      pages/        Home, Phones, PhoneDetail, Compare, Accessories, Cart, Checkout, OrderSuccess, Orders, Login, NotFound
      utils/        format.js

## Notes

This is a demo store. No real payments are processed, and login data is stored only in your browser.

Built by Eiman Shakoor.
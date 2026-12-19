# FreshCart

A grocery e-commerce front end I built while learning Next.js. It loads products from a public demo API and has a home page, product pages, and a login and register flow.

There is no live demo: GitHub Pages cannot host a Next.js app, so this runs locally or on a Node host such as Vercel.

## What it does

- Home page with a banner carousel, a categories section and a grid of products loaded from the API.
- Product page at `/productDetails/[id]`: image gallery, brand, category, title, rating and price.
- Register page with client-side validation (name, email, password, confirm password, phone) that creates an account on the demo API.
- Login page that signs in through NextAuth with a credentials provider, keeps the session and shows a toast on success or failure.
- A route guard is written in `src/proxy/proxy.ts`, but it is not wired up as middleware yet, so no page is actually protected.

## Not built yet

- The cart, brand and category pages are placeholders, so nothing can be added to a cart yet.
- The page title and description in `src/app/layout.tsx` are still the create-next-app defaults.

## Built with

- Next.js 16 with the App Router, and React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui components on Radix
- react-hook-form with Zod for the forms
- NextAuth v4 with a credentials provider
- Swiper for the banner carousel
- Sonner for toasts and lucide-react for icons

## Data and accounts

Everything comes from Route Academy's public demo API at `https://ecommerce.routemisr.com/api/v1`: products, categories, sign in and sign up. There is no backend in this repo. The login page needs an account on that API, and the register page creates one.

## Run it locally

1. Clone the repo and install:

   ```bash
   git clone https://github.com/elsaker5/ecommerce.git
   cd ecommerce
   npm install
   ```

2. Create a `.env.local` file in the project root with a secret for NextAuth:

   ```
   NEXTAUTH_SECRET=any-long-random-string
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000.

## About

I am learning front-end development and this was my first Next.js project: the App Router, server components, server actions, NextAuth and typed API calls.

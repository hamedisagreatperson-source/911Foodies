# 911Foodies — Restaurant SaaS Platform

> **"When Hunger Calls — We Answer"**

A full-stack restaurant and delivery web application for **911Foodies**, based in Aïn Beïda, Oum El Bouaghi, Algeria. Built with a **vintage comic book / pop-art aesthetic** featuring bold inks, halftone dots, action bursts, and explosive typography.

## Brand Identity
- **Colors**: Red (#E50000), Black (#0A0A0A), White (#FFFFFF)
- **Style**: Vintage old-school comics / pop-art
- **Fonts**: Bangers (display), Permanent Marker (headlines), Comic Neue (body), Cairo (Arabic)
- **Location**: Aïn Beïda, Oum El Bouaghi, Algeria
- **Phone**: 0561.306.420
- **Instagram**: [@911foodies1](https://instagram.com/911foodies1)

## Tech Stack

### Frontend (`/frontend`)
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS Variables (comic book design system)
- **State**: Zustand (cart, auth)
- **Animations**: CSS keyframes (comic-pop, ink-drop, burst-in, float-bob)
- **Icons**: Lucide React

### Backend (`/backend`)
- **Runtime**: Node.js + Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Auth**: JWT (access + refresh tokens) + bcrypt
- **Validation**: Zod

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Configure DATABASE_URL
npx prisma generate
npx prisma db push
npm run dev
# → http://localhost:4000
```

## Menu Categories
- 🍕 Wood Fired Pizza (Neapolitan)
- 🍕 Specialty Pizza
- 🍕 Pizza Fumato
- 🌮 Tacos
- 🌯 Fajitas
- 🌯 Burritos
- 🍔 Burgers
- 🍔 American Burgers
- 🍝 Pasta Waves
- 🥗 Gourmet Salads
- 🍟 Heaven Fries
- 🍟 Box Poutine
- 🍟 Sides

## Features
- Comic book themed UI with halftone patterns, ink borders, action bursts
- Full menu with Arabic + English names and DZD prices
- Shopping cart with Zustand state management
- Table reservation system
- Multi-role backend (Customer, Owner, Staff, Driver, Super Admin)
- JWT authentication with refresh tokens
- RESTful API with Zod validation
- Prisma ORM with comprehensive database schema

## License
Private — 911Foodies © 2024

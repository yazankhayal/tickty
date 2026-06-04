# TicketVault — Live Events App

A full-featured ticket discovery and purchasing app built with **Vue 3**, **Vite**, and **TailwindCSS**.

## Stack
- **Vue 3** (Composition API + `<script setup>`)
- **Vite** — blazing-fast dev server & build
- **TailwindCSS** — utility-first styling
- **Pinia** — state management
- **Vue Router 4** — client-side routing
- **Axios** — HTTP client

## Features
- 🔍 Event search with filters (keyword, category, city, country, sort)
- 🎟️ Full event detail with images, offers, seat map, presales
- 🎤 Artists / Attractions browser
- 🏟️ Venues browser
- 🛒 Cart with quantity management
- 💳 Multi-step checkout (attendee info → payment → review)
- 📋 Orders history
- 🔐 Auth (login / register) wired to your custom API
- 🔔 Toast notifications

## Setup

1. **Clone & install**
```bash
npm install
```

2. **Create `.env`** from `.env.example`:
```bash
cp .env.example .env
```
Fill in:
- `VITE_TM_API_KEY` — Get from [developer.ticketmaster.com](https://developer.ticketmaster.com)
- `VITE_API_BASE_URL` — Your backend URL

3. **Run dev server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

## Auth API Contract
Your backend endpoints (adjust in `src/api/auth.js`):

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/auth/login` | Login → `{ token, user }` |
| POST | `/auth/register` | Register → `{ token, user }` |
| POST | `/auth/logout` | Logout |
| GET | `/auth/me` | Current user |
| POST | `/orders` | Create order |
| GET | `/orders` | List orders |

## Ticketmaster APIs Used
- **Discovery API v2** — Events, Attractions, Venues, Classifications
- **Commerce API v2** — Event Offers

## Project Structure
```
src/
├── api/           # Ticketmaster + your backend API clients
├── assets/        # Global CSS (Tailwind)
├── components/
│   ├── common/    # AppNav, AppToast, EventCard
│   ├── cart/      # CartDrawer
│   ├── events/    # (extendable)
│   └── auth/      # (extendable)
├── composables/   # Reusable Vue composables
├── router/        # Vue Router config
├── stores/        # Pinia: auth, cart, events, toast
└── views/         # Page components
```

# Waitlist App

A high-performance, modern waitlist and referral system featuring gamification, sleek animations, and a polished dark-themed UI. Built with React 19, TypeScript, and Vite.

---

## Features

### Multi-Step Registration Flow

- **Step 1 — Email:** Collects the user's email address with real-time validation.
- **Step 2 — Name:** Captures the user's full name.
- **Step 3 — Confirmation:** Displays a success screen with an email verification prompt.
- Smooth animated transitions between steps powered by Framer Motion.
- Visual progress bar that tracks completion across all three steps.

### User Dashboard

- Personalized welcome message using the registrant's first name.
- **Waitlist Position** — Displays the user's current queue position.
- **Referral System** — Each user receives a unique referral code (format: `NAME-XXXX`) and a shareable invite link with one-click copy to clipboard.
- **Points & Referrals Tracker** — Real-time display of accumulated points and total referrals.

### Gamification & Rewards

Three unlockable reward tiers that encourage sharing:

| Tier               | Points Required | Reward                          |
| ------------------- | --------------- | ------------------------------- |
| Priority Access     | 50              | Skip the waitlist by 500 spots  |
| Insider Newsletter  | 100             | Weekly dev logs & insider news  |
| Founders Swag       | 500             | Limited edition hoodie          |

- Visual unlock states with gradient highlights and shimmer animations.
- Grayscale-to-color transitions for locked tiers on hover.

### UI & Visual Design

- Dark theme with a `gray-950` base and glassmorphism card effects.
- Animated floating orbs and a subtle grid overlay in the background.
- Gradient accents spanning indigo, purple, and pink tones.
- Fully responsive layout optimized for mobile, tablet, and desktop.
- Confetti burst animation on successful registration.

---

## Tech Stack

| Layer          | Technology                          |
| -------------- | ----------------------------------- |
| Framework      | React 19                            |
| Language       | TypeScript 5.8                      |
| Build Tool     | Vite 6                              |
| Styling        | Tailwind CSS (CDN)                  |
| Animations     | Framer Motion 12                    |
| Icons          | Lucide React                        |
| Effects        | Canvas Confetti                     |
| Utilities      | clsx, tailwind-merge                |
| Package Manager| pnpm (npm compatible)               |

---

## Project Structure

```
waitlist-app/
├── index.html                 # HTML entry point
├── index.tsx                  # React entry point
├── App.tsx                    # Root application component
├── types.ts                   # TypeScript type definitions
├── vite.config.ts             # Vite configuration
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript compiler options
├── components/
│   ├── Background.tsx         # Animated background (orbs + grid)
│   ├── Dashboard.tsx          # Post-registration dashboard
│   ├── RegistrationForm.tsx   # Multi-step signup form
│   └── ui/
│       ├── Button.tsx         # Reusable button component
│       └── Input.tsx          # Reusable input component
└── lib/
    └── utils.ts               # Utility functions (referral code generation, cn helper)
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd waitlist-app

# Install dependencies
npm install
```

### Development

```bash
# Start the dev server on http://localhost:3000
npm run dev
```

### Production Build

```bash
# Create an optimized production build
npm run build

# Preview the production build locally
npm run preview
```

---

## How It Works

1. **Registration** — Users enter their email and name through a two-step animated form. Upon submission, a simulated API delay creates a realistic registration experience.
2. **Profile Generation** — A `UserProfile` is created client-side containing a unique referral code, a randomized waitlist position, and an initial point balance of 10.
3. **Dashboard** — After registration, users land on a personalized dashboard where they can view their position, copy their referral link, and track progress toward reward tiers.
4. **Referral & Points** — The referral system is designed for integration with a backend. Each successful referral is intended to grant 10 points, moving users closer to unlocking tiered rewards.

> **Note:** This is a frontend demo application. All data is generated client-side and lives in React component state. Data does not persist across page refreshes. To make this production-ready, integrate a backend API, database, and email verification service.

---

## Customization

- **Rewards** — Edit the `REWARDS` array in `components/Dashboard.tsx` to change tier thresholds, titles, and descriptions.
- **Branding** — Update the gradient colors and logo in `App.tsx` to match your brand.
- **Copy** — Modify registration prompts and dashboard text directly in the component files.
- **Styling** — Tailwind utility classes are used throughout; adjust the design system by editing class names inline.

---

## Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start Vite dev server with HMR on port 3000  |
| `npm run build`   | Create a production-optimized build           |
| `npm run preview` | Serve the production build locally            |

---

## License

This project is private and not currently published under an open-source license.

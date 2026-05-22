# Beer Shop — React Fundamentals Workshop

A hands-on shopping cart project for learning React fundamentals. No external APIs — all data is local mock data.

## Tech Stack

- **React 19** — UI library
- **Vite 8** — build tool & dev server
- **Tailwind CSS 4** — utility-first styling
- **JavaScript** (no TypeScript)

## Getting Started

```bash
pnpm install
pnpm dev
```

## Branch Guide

Choose a branch based on how much guidance you want:

| Branch | Who it's for | What you get |
|--------|-------------|--------------|
| `main` | Starting point | Clean template — no hints, no comments |
| `starter` | Needs full guidance | Step-by-step TODOs with code examples |
| `guided` | Wants structure, not code | Numbered TODOs, no code examples |
| `challenge` | Self-directed | Lab name + 1-line objective only |
| `solution` | Instructor / reference | Fully implemented with best practices |

```bash
git checkout main       # clean template (default)
git checkout starter    # most guidance
git checkout guided     # medium guidance
git checkout challenge  # minimal hints
git checkout solution   # completed reference
```

## Labs

| Lab | Topic | Key Concept |
|-----|-------|-------------|
| 1 | JSX & Components | Extract reusable components from a monolith |
| 2 | Props | Pass data into components from the parent |
| 3 | Lists & Keys | Render arrays with `.map()` and `key` prop |
| 4 | State & Events | `useState`, event handlers, lift state up |
| 5 | Derived State & Conditional Rendering | Compute values from state, conditional JSX |

## Project Structure

```
src/
├── assets/            # beer product images
├── data/
│   └── products.js    # mock product data (instructor-provided)
├── components/
│   ├── CartItem.jsx
│   ├── CartList.jsx
│   ├── PromoCode.jsx
│   └── OrderSummary.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Promo Code

Type `FIRST20` in the promo code field and click Apply to get 20% off.
_(Available after completing Lab 5)_

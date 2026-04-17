# MzansiIQ — Due Diligence Platform

> Institutional-grade financial intelligence for South African markets. AI-powered due diligence in hours, not months.

---

## Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Authentication](#authentication)
- [Pages](#pages)
- [Getting Started](#getting-started)
- [How Auth Works (Technical)](#how-auth-works-technical)

---

## Overview

MzansiIQ is a web-based financial intelligence platform that provides:

- AI-powered company due diligence reports
- Interactive financial dashboards
- Market and competitor analysis
- Investment scenario modelling

---

## Project Structure

```
DueDiligence/
├── index.html              # Public landing page
├── js/
│   ├── auth.js             # Shared authentication module
│   ├── main.js             # Shared JS utilities (charts, chat)
│   └── theme.js            # Dark/light theme toggle
├── login/
│   ├── login.html          # Sign In / Create Account page
│   ├── css/styles.css
│   └── js/main.js
├── dashboard/
│   ├── dashboard.html      # 🔒 Protected — requires sign-in
│   ├── css/styles.css
│   └── js/main.js
├── report/
│   ├── report.html         # 🔒 Protected — requires sign-in
│   ├── css/styles.css
│   └── js/main.js
├── pricing/
│   ├── pricing.html        # Public pricing page
│   ├── css/styles.css
│   └── js/main.js
└── assets/
```

---

## Authentication

### How it works

Authentication is handled client-side using `localStorage` via the shared `js/auth.js` module. This is a **demo/prototype** implementation — no backend or real credentials are validated.

| Action | Behaviour |
|--------|-----------|
| **Sign In** | Saves email + timestamp to `localStorage` under key `miq_session` |
| **Create Account** | Same as Sign In — sets session and redirects to dashboard |
| **Sign Out** | Clears `localStorage` entry and redirects to home page |
| **Already signed in visits login page** | Auto-redirected to dashboard |
| **Guest visits protected page** | Auto-redirected to login page |

### What guests can see

| Page | Guests | Signed-in Users |
|------|--------|-----------------|
| Home (`index.html`) | ✅ Full access | ✅ Full access |
| Pricing | ✅ Full access | ✅ Full access |
| Sign In / Create Account | ✅ (redirected to dashboard if already signed in) | 🔄 Redirected to dashboard |
| **Dashboard** | 🔒 Redirected to login | ✅ Full access |
| **Reports** | 🔒 Redirected to login | ✅ Full access |

### Navigation behaviour

- **Guest nav**: Home · Pricing · Dark Mode · **Sign In** button
- **Signed-in nav**: Home · **Dashboard** · **Reports** · Pricing · Dark Mode · **Sign Out** button

---

## Pages

### `index.html` — Landing Page (Public)
The marketing homepage. Features hero section, product overview, how-it-works steps, and a live chat widget.

### `login/login.html` — Authentication (Public)
Two-tab form: **Sign In** and **Create Account**. On submission, saves session to `localStorage` and redirects to the dashboard.

### `dashboard/dashboard.html` — Dashboard 🔒
Interactive analytics dashboard with live charts, market ticker, portfolio overview, and AI chat analyst. Requires authentication.

### `report/report.html` — Due Diligence Report 🔒
Full institutional-grade report for Naspers Ltd, including financials, market analysis, risk assessment, and investment scenario modelling. Requires authentication.

### `pricing/pricing.html` — Pricing (Public)
Subscription tier breakdown (Starter, Professional, Enterprise).

---

## Getting Started

This is a static HTML/CSS/JS project — no build step required.

1. **Open locally**: Double-click `index.html`, or serve with any static server:
   ```bash
   # Python
   python -m http.server 8080

   # Node.js (npx)
   npx serve .
   ```

2. **Sign in**: Click **Sign In** on the nav → enter any email → click **Sign In →**

3. **Access the dashboard and reports**: After signing in, Dashboard and Reports links appear in the nav.

4. **Sign out**: Click **Sign Out** in the nav to end the session.

---

## How Auth Works (Technical)

The `js/auth.js` file exports a global `MiqAuth` object with the following API:

```js
MiqAuth.login(email)      // Saves session to localStorage
MiqAuth.logout()          // Clears session from localStorage
MiqAuth.isLoggedIn()      // Returns true if session exists
MiqAuth.getUser()         // Returns { email, ts } or null

// Called on every page load — wires up nav and guards protected pages
MiqAuth.initNav({
  requireAuth: true,                   // Redirect guests (omit for public pages)
  loginPath: '../login/login.html',    // Path to login page
  homePath: '../index.html'            // Where to redirect after sign out
})
```

### Nav element conventions

| HTML attribute / ID | Purpose |
|--------------------|---------|
| `data-auth` | Element is hidden from guests; shown after sign-in |
| `id="nav-auth-btn"` | The Sign In / Sign Out button in the nav |

> **Note**: For a production deployment, replace the `localStorage` session with a real backend authentication system (e.g. JWT tokens, OAuth, session cookies with CSRF protection).

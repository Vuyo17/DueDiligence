# MzansiIQ

## About MzansiIQ

MzansiIQ (MIQ) is a South African financial intelligence platform built to democratise institutional-grade due diligence. Traditionally, a full investment research engagement from a top consulting or advisory firm costs upwards of R4–5 million and takes 8–12 weeks to deliver. MzansiIQ changes that.

By combining AI-assisted analysis, automated data aggregation from 200+ sources, and purpose-built financial modelling tools, MzansiIQ delivers board-ready due diligence reports in under 4 hours - at a fraction of the cost. The platform is built for private equity firms, venture capital funds, investment banks, family offices, and corporate M&A teams operating in South Africa and across the continent.

### What MzansiIQ offers

- **AI-Powered Reports** - Full due diligence reports covering financials, market position, competitive landscape, risk assessment, and investment thesis - generated automatically for any listed or private company.
- **Interactive Dashboard** - Real-time portfolio monitoring, market data, and deal-flow tracking in a single view.
- **Investment Scenario Modelling** - Built-in calculator to model entry price, hold period, CAGR scenarios, and exit multiples.
- **AI Analyst Chat** - Ask follow-up questions on any report or company. Available 24/7.
- **Multi-user Access** - Role-based access for deal teams, with SOC 2 Type II certified infrastructure.

### Pricing tiers

| Plan | Price | Best for |
|------|-------|----------|
| Starter | R22,500 / month | Family offices, angel syndicates |
| Professional | R67,500 / month | PE and VC deal teams |
| Enterprise | Custom | Investment banks, large M&A teams |

---

## Repository Overview

This repository contains the full front-end codebase for the MzansiIQ web platform. It is a static HTML/CSS/JavaScript project - no framework or build tool is required to run it.

### Tech stack

- **HTML5 / CSS3** - All pages are plain HTML with scoped CSS (no preprocessor)
- **Vanilla JavaScript** - No frameworks; all interactivity is plain JS
- **Chart.js** - Used for financial charts on the dashboard and report pages
- **Google Fonts** - Playfair Display, DM Sans, DM Mono, Syne, JetBrains Mono
- **localStorage** - Used for client-side session management (demo auth)

### Project structure

```
DueDiligence/
├── index.html                  # Public landing / marketing page
├── README.md                   # This file
├── js/
│   ├── auth.js                 # Shared authentication module (MiqAuth)
│   ├── main.js                 # Shared utilities - charts, chat widget, calculator
│   └── theme.js                # Dark / light theme toggle
├── login/
│   ├── login.html              # Sign In + Create Account page
│   ├── css/styles.css
│   └── js/main.js
├── dashboard/
│   ├── dashboard.html          # 🔒 Protected - requires sign-in
│   ├── css/styles.css
│   └── js/main.js
├── report/
│   ├── report.html             # 🔒 Protected - requires sign-in
│   ├── css/styles.css
│   └── js/main.js
├── pricing/
│   ├── pricing.html            # Public pricing page
│   ├── css/styles.css
│   └── js/main.js
└── assets/
```

### Pages at a glance

| Page | Access | Description |
|------|--------|-------------|
| `index.html` | Public | Marketing homepage - hero, products, how it works, trust section |
| `login/login.html` | Public | Sign In and Create Account forms |
| `pricing/pricing.html` | Public | Subscription plan comparison |
| `dashboard/dashboard.html` | Signed-in only | Analytics dashboard with charts, ticker, and AI chat |
| `report/report.html` | Signed-in only | Full due diligence report for Naspers Ltd |

---

## Getting Started

### Prerequisites

No installation required. All you need is a modern web browser (Chrome, Firefox, Edge, Safari).

### Running locally

**Option 1 - Open directly**

Double-click `index.html` to open it in your browser. Navigation between pages will work as expected.

**Option 2 - Local development server (recommended)**

Running through a local server avoids any browser restrictions on local file paths.

```bash
# Python (built-in, no install needed)
python -m http.server 8080
# Then open: http://localhost:8080

# Node.js
npx serve .
# Then open the URL shown in the terminal
```

**Option 3 - VS Code Live Server**

Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer), right-click `index.html`, and select **Open with Live Server**.

### Cloning the repository

```bash
git clone https://github.com/Vuyo17/DueDiligence.git
cd DueDiligence
```

Then open `index.html` in your browser or start a local server as described above.

---

## Authentication

MzansiIQ uses a client-side session system powered by `localStorage` through the shared `js/auth.js` module. This is a **prototype/demo** implementation - no real credentials are validated and no backend is required.

### Signing in

1. Click **Sign In** in the navigation bar on any page.
2. Enter any email address in the form (the prefilled demo email works too).
3. Click **Sign In →** - you will be redirected to the Dashboard.

### What changes after sign-in

- The **Sign In** button in the nav becomes **Sign Out**
- **Dashboard** and **Reports** links appear in the nav
- Attempting to visit protected pages while signed out redirects to the login page automatically

### Access control summary

| Page | Guest | Signed-in |
|------|-------|-----------|
| Home | ✅ | ✅ |
| Pricing | ✅ | ✅ |
| Login | ✅ | Redirected to Dashboard |
| Dashboard | Redirected to Login | ✅ |
| Reports | Redirected to Login | ✅ |

### Signing out

Click **Sign Out** in the navigation bar. Your session is cleared and you are returned to the homepage.

---

## Technical Notes

### Auth module (`js/auth.js`)

The `MiqAuth` object is available globally on every page that loads `auth.js`:

```js
MiqAuth.login(email)      // Save session to localStorage
MiqAuth.logout()          // Clear session and redirect home
MiqAuth.isLoggedIn()      // Returns true/false
MiqAuth.getUser()         // Returns { email, ts } or null

MiqAuth.initNav({
  requireAuth: true,                 // Set on protected pages only
  loginPath: '../login/login.html',
  homePath: '../index.html'
})
```

### HTML conventions for auth-aware nav

| Attribute / ID | Purpose |
|----------------|---------|
| `data-auth` on a nav link | Hidden from guests; shown once signed in |
| `id="nav-auth-btn"` on the CTA button | Switches between "Sign In" and "Sign Out" labels |

> For a production deployment this `localStorage` session should be replaced with a proper backend - JWT tokens, OAuth 2.0, or server-side sessions with CSRF protection.


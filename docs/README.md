# Dojo 1.04 Todo Application

A todo management application built with Dojo Toolkit 1.4.0 and Backbone.js (AMD style with RequireJS).

## 🎯 Overview

This project demonstrates building a todo application using Dojo 1.4.0 for UI widgets and Backbone.js for MVC architecture with AMD module loading via RequireJS.

**Technology Stack:**
- **Dojo Toolkit 1.4.0** - JavaScript framework for UI widgets
- **Backbone.js** - MVC framework (AMD style via RequireJS)
- **RequireJS** - AMD module loader
- **Dijit Widgets** - UI components with Tundra theme
- **DummyJSON API** - External REST API for demo data
- **Playwright** - E2E testing framework
- **http-server** - Local development server
- **LocalStorage** - Client-side data persistence

## 🏗 Architecture

### Directory Structure

```
dojo-website/
├── 📂 public/                      # Entry points
│   ├── index.html                  # Main entry (redirects to dashboard)
│   └── dashboard.html              # Central dashboard
│
├── 📂 src/
│   ├── 📂 products/                # Product modules
│   │   ├── shopping/               # E-commerce product
│   │   ├── food-order/             # Food delivery product
│   │   ├── todo/                   # Todo management (active)
│   │   ├── travel-booking/         # Travel booking product
│   │   └── healthcare/             # Healthcare product
│   │
│   ├── 📂 shared/                  # Shared resources
│   │   ├── components/             # Reusable UI components
│   │   ├── utils/                  # Utility functions
│   │   ├── services/               # Common services
│   │   ├── styles/                 # Global styles
│   │   └── assets/                 # Shared assets
│   │
│   ├── 📂 core/                    # Core infrastructure
│   │   ├── config/                 # App configuration
│   │   ├── dojo/                   # Dojo integration
│   │   └── router/                 # Routing logic
│   │
│   └── 📂 layouts/                 # Page templates
│
├── 📂 tests/                       # Test suites
│   ├── unit/                       # Unit tests
│   ├── e2e/                        # End-to-end tests
│   ├── integration/                # Integration tests
│   └── fixtures/                   # Test data
│
├── 📂 docs/                        # Documentation
│   ├── ARCHITECTURE.md             # Architecture overview
│   ├── PRODUCT_GUIDE.md            # Product development guide
│   └── SECURITY_VULNERABILITIES.md # Security documentation
│
├── 📂 config/                      # Configuration files
│   └── playwright.config.js        # Test configuration
│
├── 📂 scripts/                     # Build/deploy scripts
├── 📂 playwright-report/           # Test reports
├── 📂 test-results/                # Test results
│
├── package.json
├── .gitignore
└── README.md                       # This file
```

## 🚀 Features

### Active Products

#### 📝 Todo Management
- **Personal Todo Manager** (`todo.html`) - Full CRUD operations with LocalStorage
- **API Todo List** (`contents.html`) - Displays todos from DummyJSON API
- Features: Status tracking, priority management, export/import, form validation

#### 🛒 Shopping Product
- Product catalog with DummyJSON API integration
- Shopping cart with add/remove/update quantity
- Checkout flow with form validation
- Order success confirmation

#### 🍔 Food Order Product  
- Restaurant browsing with 6 hardcoded restaurants
- Menu display with categories and prices
- Cart management per restaurant
- Order placement with customer details

#### ✈️ Travel Booking Product
- 8 destinations with travel packages
- Package filtering and selection
- Booking form with traveler details
- Booking history and management

### Platform Features
- **Dashboard** - Central hub with navigation to all products
- **Responsive Design** - Modern gradient styling and layouts
- **Comprehensive Testing** - 141 E2E tests + unit tests
- **Modular Architecture** - Independent, scalable product modules
- **Dojo 1.04 Integration** - Dijit widgets and AJAX capabilities

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers (for testing)
npx playwright install
```

## 🎮 Running the Application

### Start Development Server

```bash
npm run serve
```

Server starts at **http://localhost:8000**

### Access Points

| Page | URL |
|------|-----|
| **Entry Point** | http://localhost:8000/public/index.html |
| **Dashboard** | http://localhost:8000/public/dashboard.html |
| **Todo (Personal)** | http://localhost:8000/src/products/todo/pages/todo.html |
| **Todo (API)** | http://localhost:8000/src/products/todo/pages/contents.html |
| **Shopping** | http://localhost:8000/src/products/shopping/pages/products.html |
| **Food Order** | http://localhost:8000/src/products/food-order/pages/restaurants.html |
| **Travel Booking** | http://localhost:8000/src/products/travel-booking/pages/destinations.html |

## 🧪 Testing

### Run Tests

```bash
# Run tests (Chromium only - default)
npm test

# Run tests in specific browsers
npm run test:chromium          # Chromium/Chrome only
npm run test:firefox           # Firefox only
npm run test:webkit            # WebKit/Safari only
npm run test:all-browsers      # All browsers

# E2E tests (all browsers)
npm run test:e2e

# E2E with browser visible
npm run test:e2e:headed

# Interactive UI mode
npm run test:e2e:ui

# Debug mode
npm run test:e2e:debug

# View HTML report
npm run test:report

# Unit tests (opens in browser)
npm run test:unit

# Update visual snapshots
npm run test:visual
```

### Test Coverage

- **141 E2E Tests** - Full user workflows across all products
  - Dashboard navigation and styling
  - Todo CRUD operations (personal and API)
  - Shopping product flows (browse, cart, checkout)
  - Food order flows (restaurants, menu, cart, checkout)
  - Travel booking flows (destinations, packages, booking)
  - Cross-product navigation
  - Visual regression tests
  
- **44 Unit Tests** - Component and service logic
  - Form validation
  - Dijit widget functionality
  - API data handling
  - Business logic

For detailed testing documentation, see [tests/TEST_DOCUMENTATION.md](../tests/TEST_DOCUMENTATION.md)

## 📚 Documentation

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture and design patterns
- **[PRODUCT_GUIDE.md](PRODUCT_GUIDE.md)** - How to add new products
- **[SECURITY_VULNERABILITIES.md](SECURITY_VULNERABILITIES.md)** - Security analysis and CVEs
- **[TEST_DOCUMENTATION.md](../tests/TEST_DOCUMENTATION.md)** - Testing guide and strategies

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)  
- Mobile Chrome & Safari
- Internet Explorer 7+ (legacy Dojo 1.04 support)

## 📋 Pages Overview

### Dashboard (`public/dashboard.html`)
- Central navigation hub
- Welcome message and feature cards
- Navigation to all products
- Gradient header design with modern styling

### Todo Management
**Personal Manager** (`src/products/todo/pages/todo.html`)
- CRUD operations with LocalStorage persistence
- Form validation with Dijit widgets
- Priority levels and status tracking
- Export/Import functionality

**API List** (`src/products/todo/pages/contents.html`)
- Fetches from DummyJSON API (https://dummyjson.com/todos)
- Displays 20 todos with dynamic rendering
- Status badges (Completed/Pending)
- Summary statistics bar
- Loading states and error handling

### Shopping Product (`src/products/shopping/pages/`)
- Product catalog from DummyJSON API
- Shopping cart management
- Checkout flow with validation
- Order confirmation

### Food Order Product (`src/products/food-order/pages/`)
- 6 hardcoded restaurants
- Menu browsing with categories
- Restaurant-specific cart
- Order placement and history

### Travel Booking Product (`src/products/travel-booking/pages/`)
- 8 destination options
- Travel package filtering
- Booking form with traveler details
- Booking history management

## 🔧 CDN Resources

- **Dojo Core**: https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dojo/dojo.xd.js
- **Tundra Theme**: https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dijit/themes/tundra/tundra.css

## ⚠️ Important Notes

- **Dojo 1.04** is a legacy version (EOL ~2010) - for new projects, use modern frameworks
- **Internet required** - CDN-hosted Dojo files
- **Security**: See SECURITY_VULNERABILITIES.md - contains known CVEs and vulnerabilities
- **Educational purpose** - Demonstrates architecture, not production-ready security

---

**Last Updated**: November 18, 2025  
**Test Coverage**: 141 E2E tests, 44 unit tests, all passing

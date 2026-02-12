# Dojo 1.04 Website

A todo management application built with Dojo Toolkit 1.4.0 and Backbone.js.

## Technology Stack

### Core Frameworks
- **Dojo Toolkit** - 1.4.0 (March 2009, loaded from Google CDN)
- **Backbone.js** - 1.4.1 (MVC framework with AMD module pattern)
- **Underscore.js** - 1.13.6 (Backbone dependency)
- **jQuery** - 3.6.0 (DOM manipulation)
- **RequireJS** - Latest (AMD module loader)

### UI Components
- **Dijit** - 1.4.0 (Dojo widget library)
- **Tundra Theme** - 1.4.0 (Dijit default theme)

### Testing
- **Playwright** - ^1.40.0 (E2E testing framework)
- **http-server** - ^14.1.1 (Development server)

### Architecture
- **MVC Pattern** - Backbone Models, Views, Collections
- **AMD Modules** - RequireJS for modular code organization
- **Client-Side Storage** - localStorage for data persistence

## How to Run

**Using npm:**
```bash
npm run serve
```

Then open http://localhost:8000 in your browser.

## Running Tests

**Install dependencies:**
```bash
npm install
npx playwright install
```

**Run all tests:**
```bash
npm test
```

**Additional commands:**
```bash
# View test report
npm run test:report

# Update visual snapshots
npm run test:visual
```

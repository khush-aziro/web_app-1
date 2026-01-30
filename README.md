# Dojo 1.04 Website

A todo management application built with Dojo Toolkit version 1.04 and Backbone.js (AMD style with RequireJS).

## Features

- **Dashboard**: Central navigation hub
- **Todo Management**: Personal todo manager with Backbone.js MVC architecture
- **Dojo 1.4.0**: Uses Dojo Toolkit via CDN (version 1.4.0)
- **Backbone.js AMD**: Todo functionality uses Backbone.js in AMD style loaded via RequireJS
- **Dijit Widgets**: Button, ValidationTextBox, and other Dojo UI components
- **Responsive Design**: Mobile-friendly layout with minimalistic styling
- **LocalStorage**: Client-side data persistence for todos

## Project Structure

```
dojo-website/
├── public/                              # Public entry points
│   ├── index.html                       # Entry point (redirects to dashboard)
│   ├── dashboard.html                   # Dashboard with navigation
│   └── controllers/
│       └── dashboard-controller.js      # Dashboard navigation controller
├── src/
│   ├── products/                        # Product-specific modules
│   │   └── todo/                        # Todo product
│   │       ├── pages/                   # Todo pages
│   │       │   └── todo.html            # Personal todo manager
│   │       ├── requireConfig.js         # RequireJS configuration
│   │       ├── app-bootstrap.js         # Application bootstrap
│   │       ├── models/                  # Backbone models
│   │       ├── collections/             # Backbone collections
│   │       ├── views/                   # Backbone views
│   │       ├── routers/                 # Backbone routers
│   │       └── styles/                  # Todo-specific styles
│   ├── shared/                          # Shared across products
│   │   ├── components/                  # Reusable components
│   │   ├── utils/                       # Helper functions
│   │   ├── services/                    # Common services
│   │   └── styles/                      # Global styles
│   └── core/                            # Core infrastructure
│       ├── config/                      # App configuration
│       ├── dojo/                        # Dojo integration
│       └── router/                      # Routing logic
├── tests/
│   ├── e2e/                             # E2E tests
│   ├── unit/                            # Unit tests
│   └── fixtures/                        # Test data
├── config/
│   └── playwright.config.js             # Test configuration
├── docs/                                # Documentation
├── package.json
└── README.md
```

## How to Run

### Option 1: Direct File Access
1. Open `public/index.html` in your web browser
2. The page will automatically redirect to the dashboard
3. Click "Manage Personal Todos" to access the todo manager
4. Use "← Back to Dashboard" to return

### Option 2: Using a Local Web Server (Recommended)

For better compatibility and to serve the directory structure correctly:

**Using npm (included in package.json):**
```bash
npm run serve
```

**Using Python 3:**
```bash
python3 -m http.server 8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

## Technologies Used

- **Dojo Toolkit 1.4.0** - JavaScript framework for UI widgets
- **Backbone.js** - MVC framework (AMD style via RequireJS)
- **RequireJS** - AMD module loader
- **Dijit Widgets** - UI components (Button, ValidationTextBox, DateTextBox)
- **HTML5** - Page structure
- **CSS3** - Styling with responsive design
- **Tundra Theme** - Dijit's default theme
- **LocalStorage** - Client-side data persistence

## Pages Overview

### Dashboard (`public/dashboard.html`)
- Welcome message and site description
- Navigation to todo manager
- Information card with site features
- Uses Dojo 1.4.0 for UI widgets

### Todo Product

**Personal Todo Manager (`src/products/todo/pages/todo.html`)**
- Add new personal todos with title, description, and priority
- CRUD operations (Create, Read, Update, Delete)
- Toggle todo status (Pending/Completed)
- LocalStorage persistence
- Built with Backbone.js MVC architecture (AMD style)
- Loaded via RequireJS for modular structure

## Browser Compatibility

This website is tested with:
- Chrome/Chromium-based browsers (Chrome, Edge, Brave, etc.)

The application uses Dojo 1.4.0 which is compatible with older browsers, but testing is focused on modern Chromium-based browsers.

## Customization

### Changing Colors
Modify the gradient colors in `styles.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding More Pages
1. Create a new HTML file
2. Include the Dojo CDN and required modules
3. Add navigation buttons to link from existing pages

## Running Tests

This project includes a comprehensive test suite to ensure functionality remains intact during migration from Dojo 1.04 to modern versions.

### Quick Start

**Install dependencies:**
```bash
npm install
npx playwright install
```

**Run all tests (automatically starts server):**
```bash
npm test
```

The test suite automatically starts the http-server before running tests and stops it afterward. This works cross-platform on Windows, macOS, and Linux.

### Test Coverage

- **E2E Tests (Chromium)**: 
  - Dashboard navigation
  - Todo management operations
  - Form validation
  - Visual regression tests
  
- **Unit Tests**: Business logic validation for todo operations

- **Visual Regression**: Screenshot comparison for UI consistency

### Additional Commands

```bash
# View HTML test report
npm run test:report

# Update visual snapshots (after intentional UI changes)
npm run test:visual

# Start development server manually
npm run serve
```

### CI/CD Pipeline Support

The tests are optimized for CI/CD environments:
- **Headless by default**: No GUI required
- **Cross-platform**: Works on Windows, macOS, Linux
- **Automatic server management**: webServer config in playwright.config.js
- **Retry logic**: Automatically retries failed tests in CI (2 retries)
- **Parallel execution**: Tests run in parallel for speed (sequential in CI for stability)
- **Browser**: Tests run on Chromium only

**For GitHub Actions / Jenkins / Azure DevOps:**
```yaml
- name: Install dependencies
  run: npm install && npx playwright install --with-deps

- name: Run tests
  run: npm test

- name: Upload test results
  if: always()
  uses: actions/upload-artifact@v3
  with:
    name: playwright-report
    path: playwright-report/
```

### Visual Regression Testing

Snapshot tests capture full-page screenshots to detect any UI changes:

1. **Create baseline snapshots** (first time):
   ```bash
   npm run test:visual
   ```

2. **Run tests to compare** against baseline:
   ```bash
   npm test
   ```

3. **View differences** if tests fail:
   ```bash
   npm run test:report
   ```

4. **Update snapshots** if changes are intentional:
   ```bash
   npm run test:visual
   ```

### Testing Philosophy

Tests are designed to:
- **Detect Dojo upgrades breaking changes**: High-level tests verify core functionality
- **Catch regressions**: Ensure new features don't break existing functionality  
- **Support refactoring**: Tests validate behavior, not implementation
- **Enable confident deployments**: Comprehensive coverage for dashboard and todo

For detailed testing documentation, see **[`tests/TEST_DOCUMENTATION.md`](tests/TEST_DOCUMENTATION.md)**.

## CDN Resources Used

- Dojo Core: `https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dojo/dojo.xd.js`
- Tundra Theme CSS: `https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dijit/themes/tundra/tundra.css`

## Notes

- Dojo 1.04 is a legacy version; for new projects, consider using modern frameworks
- The website uses CDN-hosted Dojo files, so an internet connection is required
- All navigation uses simple `window.location.href` for page transitions

## License

Free to use and modify for learning purposes.

---

Created on November 12, 2025

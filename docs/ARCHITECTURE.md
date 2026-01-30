# Architecture Documentation

## Overview

This project follows a **scalable multi-product architecture** where each product (Shopping, Food Order, Todo, Travel Booking, Healthcare) is organized as an independent module with clear boundaries.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         PUBLIC                               │
│  ┌─────────────┐  ┌──────────────┐                         │
│  │  index.html  │  │dashboard.html│                         │
│  └─────────────┘  └──────────────┘                         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                          SRC/                                │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    PRODUCTS/                          │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐          │  │
│  │  │ Shopping │  │Food Order│  │   Todo   │  ...     │  │
│  │  │ ┌──────┐ │  │ ┌──────┐ │  │ ┌──────┐ │          │  │
│  │  │ │Pages │ │  │ │Pages │ │  │ │Pages │ │          │  │
│  │  │ │Comp. │ │  │ │Comp. │ │  │ │Comp. │ │          │  │
│  │  │ │Servs.│ │  │ │Servs.│ │  │ │Servs.│ │          │  │
│  │  │ │Styles│ │  │ │Styles│ │  │ │Styles│ │          │  │
│  │  │ └──────┘ │  │ └──────┘ │  │ └──────┘ │          │  │
│  │  └──────────┘  └──────────┘  └──────────┘          │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                               │
│                              ▼                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                     SHARED/                           │  │
│  │  ┌──────────┐  ┌────────┐  ┌────────┐  ┌────────┐  │  │
│  │  │Components│  │ Utils  │  │Services│  │ Styles │  │  │
│  │  └──────────┘  └────────┘  └────────┘  └────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                               │
│                              ▼                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                      CORE/                            │  │
│  │  ┌────────┐  ┌──────┐  ┌────────┐                   │  │
│  │  │ Config │  │ Dojo │  │ Router │                   │  │
│  │  └────────┘  └──────┘  └────────┘                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Key Principles

### 1. **Product Isolation**
- Each product is self-contained in its own directory
- Products have minimal dependencies on each other
- Can be developed, tested, and deployed independently
- Easy to add or remove products

### 2. **Shared Foundation**
- Common UI components live in `src/shared/components/`
- Utility functions and helpers in `src/shared/utils/`
- Global styles ensure consistent branding
- Shared services for auth, analytics, etc.

### 3. **Core Infrastructure**
- Application-wide configuration
- Routing and navigation logic
- Dojo toolkit integration
- Bootstrap and initialization

### 4. **Separation of Concerns**
```
Pages       → User interface (HTML)
Components  → Reusable UI widgets
Services    → Business logic & API calls
Styles      → Product-specific CSS
Assets      → Images, icons, fonts
```

## Directory Structure

```
dojo-website/
├── public/                    # Entry points
├── src/
│   ├── products/             # Product modules
│   │   ├── shopping/
│   │   ├── food-order/
│   │   ├── todo/
│   │   ├── travel-booking/
│   │   └── healthcare/
│   ├── shared/               # Shared resources
│   │   ├── components/
│   │   ├── utils/
│   │   ├── services/
│   │   ├── styles/
│   │   └── assets/
│   ├── core/                 # Core infrastructure
│   │   ├── config/
│   │   ├── dojo/
│   │   └── router/
│   └── layouts/              # Page templates
├── tests/                    # Test suites
│   ├── unit/
│   ├── e2e/
│   ├── integration/
│   └── fixtures/
├── docs/                     # Documentation
├── config/                   # Configuration files
└── scripts/                  # Build/deploy scripts
```

## Technology Stack

- **Framework**: Dojo Toolkit 1.04
- **UI Library**: Dijit widgets
- **Testing**: Playwright (E2E), Custom unit tests
- **Build**: npm scripts
- **Server**: http-server for local development

## Data Flow

```
User Action → Page Event → Component → Service → API
                                                   ↓
User ← Page Update ← Component Update ← Service ← Response
```

## Routing Strategy

- **Current**: Simple navigation with `window.location.href`
- **Future**: Client-side router with history API
- **Routes**: Defined in `src/core/config/routes.js`

## Scalability Considerations

### Horizontal Scaling (More Products)
- Add new product directory under `src/products/`
- Follow same structure (pages, components, services, styles)
- Register routes in core router
- Add tests in appropriate test directory

### Vertical Scaling (Product Growth)
- Break large products into sub-modules
- Use lazy loading for heavy components
- Implement code splitting
- Cache shared resources

### Team Scaling
- Teams can own specific products
- Shared resources have designated owners
- Core infrastructure managed by platform team
- Clear ownership in CODEOWNERS file

## Testing Strategy

```
Unit Tests      → Test individual functions/components
Integration     → Test product features end-to-end
E2E Tests       → Test complete user flows
Visual Tests    → Snapshot testing for UI
```

## Performance Optimization

1. **Code Splitting**: Load products on-demand
2. **Lazy Loading**: Defer non-critical resources
3. **Caching**: Cache shared components and styles
4. **Minification**: Compress production assets
5. **CDN**: Serve static assets from CDN

## Security

- Input validation in shared utilities
- XSS prevention in components
- CSRF protection for forms
- Secure API communication
- Regular security audits

## Future Enhancements

1. **Micro-frontends**: Deploy products independently
2. **Module Federation**: Share code between products at runtime
3. **Service Workers**: Offline support
4. **Progressive Web App**: Native-like experience
5. **Monorepo**: Use workspaces for better dependency management

## Development Workflow

```
1. Create feature branch
2. Develop in product directory
3. Use shared components
4. Write tests (unit + e2e)
5. Update documentation
6. Submit PR for review
7. Merge to main
8. Deploy
```

## Deployment Strategy

- **Development**: Local http-server
- **Staging**: Testing environment
- **Production**: CDN + static hosting
- **CI/CD**: Automated testing and deployment

## Maintenance

- Regular dependency updates
- Security patches
- Performance monitoring
- User feedback integration
- Technical debt tracking

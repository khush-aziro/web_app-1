# Module Metrics and Dependency Analysis

**Generated**: November 18, 2025  
**Project**: Dojo Website

---

## Dependency Matrix

| Module | Consumer Files | Method Invocations | Status |
|--------|----------------|-------------------|--------|
| AnalyticsService | 4 | 17 | Active |
| ValidationService | 3 | 14 | Active |
| CartService | 3 | 12 | Active |
| OrderService | 4 | 10+ | Active |
| NotificationComponent | 2 | 9 | Active |
| RestaurantData | 3 | 7 | Active |
| TravelData | 3 | 7 | Active |
| TravelBookingService | 3 | 6 | Active |
| HelperUtils | 3 | 3 | Active |
| ProductService | 1 | 3 | Active |
| ProductCard | 1 | 2 | Active |

---

## Module Count and Usage

### Shared Modules
| Module | Location | LOC | Consumer Files | Invocations |
|--------|----------|-----|----------------|-------------|
| HelperUtils | `src/shared/utils/helpers.js` | 250 | 3 | 3 |
| ValidationService | `src/shared/services/validation.js` | 270 | 3 | 14 |
| AnalyticsService | `src/shared/services/analytics.js` | 160 | 4 | 17 |
| NotificationComponent | `src/shared/components/notification.js` | 130 | 2 | 9 |

### Controllers
| Module | Location | LOC | Consumer Files | Dependencies |
|--------|----------|-----|----------------|--------------|
| DashboardController | `public/controllers/dashboard-controller.js` | 120 | 1 | 3 |
| TodoController | `src/products/todo/controllers/todo-controller.js` | 224 | 1 | 0 |
| ProductsController | `src/products/shopping/controllers/products-controller.js` | 145 | 1 | 5 |
| RestaurantsController | `src/products/food-order/controllers/restaurants-controller.js` | 175 | 1 | 4 |
| DestinationsController | `src/products/travel-booking/controllers/destinations-controller.js` | 147 | 1 | 3 |

### Product Services
| Module | Location | LOC | Consumer Files | Invocations |
|--------|----------|-----|----------------|-------------|
| ProductService | `src/products/shopping/services/product-service.js` | 68 | 1 | 3 |
| CartService | `src/products/shopping/services/cart-service.js` | 101 | 3 | 12 |
| ProductCard | `src/products/shopping/components/product-card.js` | 55 | 1 | 2 |
| RestaurantData | `src/products/food-order/services/restaurant-data.js` | 200 | 3 | 7 |
| OrderService | `src/products/food-order/services/order-service.js` | 122 | 4 | 10+ |
| TravelData | `src/products/travel-booking/services/travel-data.js` | 180 | 3 | 7 |
| TravelBookingService | `src/products/travel-booking/services/booking-service.js` | 80 | 3 | 6 |

---

## Overall Project Metrics

### Files by Language (Application)

| Language | Files | Lines of Code |
|----------|-------|---------------|
| JavaScript | 17 | ~2,427 |
| HTML | 18 | ~3,500 |
| CSS | 2 | ~800 |
| Markdown | 4 | ~2,000 |
| JSON | 2 | ~50 |
| **Total** | **43** | **~8,777** |

### Files by Language (Tests)

| Language | Files | Lines of Code |
|----------|-------|---------------|
| JavaScript | 2 | ~850 |
| HTML | 1 | ~200 |
| **Total** | **3** | **~1,050** |


## Module Statistics Summary

| Metric | Count |
|--------|-------|
| Total JavaScript Modules | 17 |
| Active Modules | 17 |
| Inactive Modules | 0 |
| Controllers | 5 |
| Services | 7 |
| Utilities | 4 |
| Components | 1 |
| Data Providers | 2 |
| Total Dependencies | 89+ |
| Circular Dependencies | 0 |

---

**Document Version**: 1.0  
**Last Updated**: November 18, 2025

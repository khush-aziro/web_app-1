# Product Development Guide

This guide helps you add new products to the Dojo 1.04 multi-product platform.

## Quick Start: Adding a New Product

### 1. Create Product Directory Structure

```bash
mkdir -p src/products/your-product/{pages,components,services,styles,assets/images}
```

### 2. Create Your First Page

Create `src/products/your-product/pages/main.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Your Product - Dojo 1.04</title>
    <link rel="stylesheet" href="https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dijit/themes/tundra/tundra.css">
    <link rel="stylesheet" href="../../../shared/styles/styles.css">
    <link rel="stylesheet" href="../styles/your-product.css">
    <script src="https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dojo/dojo.xd.js" 
            djConfig="parseOnLoad: true"></script>
    <script>
        dojo.require("dijit.form.Button");
        
        function goBack() {
            window.location.href = "../../../../public/dashboard.html";
        }
        
        dojo.addOnLoad(function() {
            console.log("Your Product loaded");
        });
    </script>
</head>
<body class="tundra">
    <div id="container">
        <div class="page-header">
            <h1>Your Product</h1>
            <p class="subtitle">Product description</p>
        </div>
        
        <div class="content-section">
            <button dojoType="dijit.form.Button" 
                    onClick="goBack()" 
                    class="back-button">
                ← Back to Dashboard
            </button>
            
            <!-- Your content here -->
        </div>
    </div>
</body>
</html>
```

### 3. Create Product Styles

Create `src/products/your-product/styles/your-product.css`:

```css
/* Product-specific styles */
.your-product-container {
    /* Custom styles */
}
```

### 4. Add to Dashboard

Update `public/dashboard.html` to add a navigation button:

```javascript
function navigateToYourProduct() {
    window.location.href = "../src/products/your-product/pages/main.html";
}
```

```html
<button dojoType="dijit.form.Button" 
        onClick="navigateToYourProduct()" 
        class="nav-button">
    Your Product Name
</button>
```

### 5. Create Tests

Create `tests/e2e/your-product.spec.js`:

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Your Product', () => {
  test('should load main page', async ({ page }) => {
    await page.goto('http://localhost:8000/src/products/your-product/pages/main.html');
    
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Your Product');
  });
});
```

### 6. Document Your Product

Update `src/products/README.md` to add your product information.

## Product Structure Template

```
your-product/
├── pages/              # HTML pages
│   ├── main.html       # Main entry page
│   ├── list.html       # List view (if applicable)
│   └── detail.html     # Detail view (if applicable)
│
├── components/         # Reusable components
│   ├── card.js         # Component logic
│   └── form.js
│
├── services/           # Business logic & API
│   ├── api-service.js  # API calls
│   └── data-service.js # Data manipulation
│
├── styles/             # Product styles
│   └── your-product.css
│
└── assets/             # Product assets
    └── images/
```

## Using Shared Resources

### Import Shared Styles
```html
<link rel="stylesheet" href="../../../shared/styles/styles.css">
```

### Use Shared Utilities
```javascript
// In your JavaScript
dojo.require("shared.utils.validators");

// Use shared functions
var isValid = shared.utils.validators.validateEmail(email);
```

### Reuse Shared Components
```html
<!-- Include shared component -->
<script src="../../../shared/components/modal.js"></script>
```

## Best Practices

### 1. **Keep Products Independent**
- Avoid direct dependencies between products
- Use shared resources for common functionality
- Each product should work standalone

### 2. **Follow Naming Conventions**
- **Files**: kebab-case (e.g., `product-list.html`)
- **Classes**: BEM methodology (e.g., `.product-card__title`)
- **Functions**: camelCase (e.g., `loadProductData()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_ITEMS`)

### 3. **Handle Errors Gracefully**
```javascript
dojo.xhrGet({
    url: "/api/data",
    handleAs: "json",
    load: function(response) {
        // Success handling
    },
    error: function(error) {
        console.error("Error:", error);
        // Show user-friendly error message
    }
});
```

### 4. **Write Tests**
- Unit tests for services and utilities
- E2E tests for user flows
- Test edge cases and error scenarios

### 5. **Document Your Code**
```javascript
/**
 * Fetches product data from the API
 * @param {number} productId - The ID of the product
 * @returns {Promise} Product data
 */
function fetchProduct(productId) {
    // Implementation
}
```

### 6. **Optimize Performance**
- Minimize DOM manipulations
- Cache frequently used data
- Lazy load images and heavy resources
- Use Dojo's built-in optimization features

## Common Patterns

### Pattern 1: List-Detail Flow
```
1. List Page (shows all items)
   ↓
2. User clicks item
   ↓
3. Detail Page (shows item details)
   ↓
4. Back to list
```

### Pattern 2: Form Submission
```javascript
function submitForm() {
    // Get form values
    var data = {
        field1: dijit.byId("field1").getValue(),
        field2: dijit.byId("field2").getValue()
    };
    
    // Validate
    if (!validateData(data)) {
        alert("Please fix errors");
        return;
    }
    
    // Submit
    dojo.xhrPost({
        url: "/api/submit",
        postData: dojo.toJson(data),
        handleAs: "json",
        load: function(response) {
            alert("Success!");
        },
        error: function(error) {
            alert("Error: " + error);
        }
    });
}
```

### Pattern 3: Data Fetching & Rendering
```javascript
function loadAndRenderData() {
    showLoading();
    
    dojo.xhrGet({
        url: "/api/data",
        handleAs: "json",
        load: function(response) {
            hideLoading();
            renderData(response.data);
        },
        error: function(error) {
            hideLoading();
            showError("Failed to load data");
        }
    });
}

function renderData(data) {
    var container = dojo.byId("dataContainer");
    var html = "";
    
    data.forEach(function(item) {
        html += '<div class="item">' + item.name + '</div>';
    });
    
    container.innerHTML = html;
}
```

## Debugging Tips

1. **Use Browser DevTools**: Check console for Dojo errors
2. **Dojo Debug Mode**: Add `isDebug: true` to djConfig
3. **Network Tab**: Monitor API calls
4. **Breakpoints**: Debug JavaScript execution
5. **Dijit Inspector**: Use Firebug's Dijit Inspector (if available)

## Getting Help

- Check `docs/ARCHITECTURE.md` for system overview
- Review existing products (e.g., `todo/`) for examples
- Consult Dojo 1.04 documentation: http://dojotoolkit.org/
- Ask the team for guidance

## Checklist

Before marking your product complete:

- [ ] All pages load without errors
- [ ] Navigation works correctly
- [ ] Styles are consistent with design system
- [ ] Forms validate input properly
- [ ] API calls handle errors
- [ ] Tests pass (unit + e2e)
- [ ] Code is documented
- [ ] README is updated
- [ ] No console errors
- [ ] Works across browsers (Chrome, Firefox, Safari)

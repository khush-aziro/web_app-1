# Shared Components & Services

Reusable JavaScript modules and utilities for all product modules.

## 📦 Available Modules

### 1. Analytics Service (`services/analytics.js`)
Track user interactions, page views, and events across all products.

**Features:**
- Automatic page view tracking
- Visit counter
- Custom event tracking
- Button click tracking
- Form submission tracking
- Analytics summary and reports

**Usage:**
```html
<script src="/src/shared/services/analytics.js"></script>
```

```javascript
// Auto-initialized on page load via dojo.ready

// Track custom event
AnalyticsService.trackEvent('Product', 'View', 'Laptop-Pro', 1);

// Track button click
AnalyticsService.trackButtonClick('Manage Todos', 'Dashboard');

// Track form submission
AnalyticsService.trackFormSubmission('checkout-form', true);

// Get visit count
var visits = AnalyticsService.getVisitCount();

// Get analytics summary
var summary = AnalyticsService.getSummary();
console.log('Total Visits:', summary.totalVisits);
console.log('Total Events:', summary.totalEvents);
```

---

### 2. Validation Service (`services/validation.js`)
Comprehensive form validation utilities.

**Features:**
- Email validation
- Phone number validation (US format)
- Required field validation
- Length validation (min/max)
- Numeric validation
- Date validation
- Credit card validation (Luhn algorithm)
- ZIP code validation
- URL validation
- Form validation with rules
- HTML sanitization

**Usage:**
```html
<script src="/src/shared/services/validation.js"></script>
```

```javascript
// Validate email
if (ValidationService.isValidEmail('user@example.com')) {
    console.log('Valid email');
}

// Validate phone
if (ValidationService.isValidPhone('(123) 456-7890')) {
    console.log('Valid phone');
}

// Validate form with rules
var formData = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '1234567890',
    age: '25'
};

var rules = {
    name: {
        required: true,
        minLength: 2,
        maxLength: 50,
        requiredMessage: 'Name is required',
        minLengthMessage: 'Name must be at least 2 characters'
    },
    email: {
        required: true,
        email: true,
        emailMessage: 'Please enter a valid email'
    },
    phone: {
        required: true,
        phone: true
    },
    age: {
        required: true,
        numeric: true
    }
};

var result = ValidationService.validateForm(formData, rules);
if (result.isValid) {
    console.log('Form is valid!');
} else {
    console.log('Errors:', result.errors);
    ValidationService.displayErrors(result.errors, '#error-container');
}
```

---

### 3. Helper Utilities (`utils/helpers.js`)
Common utility functions for everyday tasks.

**Features:**
- Currency formatting
- Date formatting
- Phone number formatting
- String manipulation (truncate, capitalize, titleCase)
- Debounce function
- Unique ID generation
- Deep clone objects
- Query parameter handling
- Loading states
- Message displays
- Local storage helpers
- Array utilities

**Usage:**
```html
<script src="/src/shared/utils/helpers.js"></script>
```

```javascript
// Format currency
var price = HelperUtils.formatCurrency(1234.56); // "$1234.56"

// Format date
var date = HelperUtils.formatDate('2025-11-18', 'MM/DD/YYYY'); // "11/18/2025"

// Format phone
var phone = HelperUtils.formatPhoneNumber('1234567890'); // "(123) 456-7890"

// Truncate string
var text = HelperUtils.truncate('Very long text here...', 20); // "Very long text he..."

// Show loading
HelperUtils.showLoading('content-area', 'Loading products...');
HelperUtils.hideLoading('content-area');

// Show messages
HelperUtils.showSuccess('Order placed successfully!');
HelperUtils.showError('Failed to process payment');

// Storage helpers
HelperUtils.storage.set('user', {name: 'John', id: 123});
var user = HelperUtils.storage.get('user');

// Array utilities
var unique = HelperUtils.array.unique([1, 2, 2, 3, 3, 4]); // [1, 2, 3, 4]
var shuffled = HelperUtils.array.shuffle([1, 2, 3, 4, 5]);
```

---

### 4. Notification Component (`components/notification.js`)
Toast notification system for user feedback.

**Features:**
- Success, error, warning, info notifications
- Auto-dismiss with configurable duration
- Multiple notifications stacking
- Smooth animations
- Mobile responsive

**Usage:**
```html
<link rel="stylesheet" href="/src/shared/styles/shared-components.css">
<script src="/src/shared/components/notification.js"></script>
```

```javascript
// Auto-initialized on page load via dojo.ready

// Show notifications
NotificationComponent.success('Item added to cart!');
NotificationComponent.error('Failed to process request');
NotificationComponent.warning('Stock is running low');
NotificationComponent.info('New features available');

// Custom duration (0 = no auto-dismiss)
NotificationComponent.success('Saved!', 5000); // 5 seconds

// Clear all notifications
NotificationComponent.clear();
```

---

## 🎨 Shared Styles

### Including Shared Styles
```html
<!-- Base styles (always include) -->
<link rel="stylesheet" href="/src/shared/styles/styles.css">

<!-- Component styles (include if using notifications, loading, messages) -->
<link rel="stylesheet" href="/src/shared/styles/shared-components.css">
```

### Available CSS Classes

**Loading States:**
```html
<div class="loading">
    <div class="spinner"></div>
    <p>Loading...</p>
</div>
```

**Messages:**
```html
<div class="message message-success">Success message</div>
<div class="message message-error">Error message</div>
<div class="message message-warning">Warning message</div>
<div class="message message-info">Info message</div>
```

**Validation Errors:**
```html
<div class="validation-errors">
    <h4>Please fix the following errors:</h4>
    <ul>
        <li>Name is required</li>
        <li>Invalid email format</li>
    </ul>
</div>
```

---

## 📋 Complete Example

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Example Page</title>
    
    <!-- Dojo Framework -->
    <link rel="stylesheet" href="https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dijit/themes/tundra/tundra.css">
    <script src="https://ajax.googleapis.com/ajax/libs/dojo/1.4.0/dojo/dojo.xd.js"></script>
    
    <!-- Shared Styles -->
    <link rel="stylesheet" href="/src/shared/styles/styles.css">
    <link rel="stylesheet" href="/src/shared/styles/shared-components.css">
    
    <!-- Shared Services & Components -->
    <script src="/src/shared/services/analytics.js"></script>
    <script src="/src/shared/services/validation.js"></script>
    <script src="/src/shared/utils/helpers.js"></script>
    <script src="/src/shared/components/notification.js"></script>
    
    <script>
        dojo.ready(function() {
            // Analytics is auto-initialized
            console.log('Visits:', AnalyticsService.getVisitCount());
            
            // Track button click
            document.getElementById('submitBtn').onclick = function() {
                AnalyticsService.trackButtonClick('Submit Form', 'Example');
                
                // Validate form
                var formData = {
                    email: document.getElementById('email').value,
                    name: document.getElementById('name').value
                };
                
                var rules = {
                    email: { required: true, email: true },
                    name: { required: true, minLength: 2 }
                };
                
                var result = ValidationService.validateForm(formData, rules);
                
                if (result.isValid) {
                    NotificationComponent.success('Form submitted successfully!');
                    AnalyticsService.trackFormSubmission('example-form', true);
                } else {
                    NotificationComponent.error('Please fix validation errors');
                    ValidationService.displayErrors(result.errors, '#errors');
                }
            };
        });
    </script>
</head>
<body class="tundra">
    <div class="container">
        <h1>Example Form</h1>
        
        <div id="errors"></div>
        
        <div class="form-group">
            <label>Name:</label>
            <input type="text" id="name" class="input-field">
        </div>
        
        <div class="form-group">
            <label>Email:</label>
            <input type="email" id="email" class="input-field">
        </div>
        
        <button id="submitBtn" class="btn btn-primary">Submit</button>
    </div>
</body>
</html>
```

---

## 🚀 Getting Started

### 1. Include in Your Page

Add to `<head>` section:
```html
<!-- Shared Services -->
<script src="/src/shared/services/analytics.js"></script>
<script src="/src/shared/services/validation.js"></script>
<script src="/src/shared/utils/helpers.js"></script>
<script src="/src/shared/components/notification.js"></script>

<!-- Shared Styles -->
<link rel="stylesheet" href="/src/shared/styles/shared-components.css">
```

### 2. Use in Your Code

```javascript
dojo.ready(function() {
    // Analytics auto-tracks page views
    
    // Use validation
    if (ValidationService.isValidEmail(email)) {
        // Process email
    }
    
    // Use helpers
    var formatted = HelperUtils.formatCurrency(price);
    
    // Show notification
    NotificationComponent.success('Action completed!');
});
```

---

## 📊 Analytics Dashboard Example

```javascript
// Get analytics summary
var summary = AnalyticsService.getSummary();

console.log('=== Analytics Summary ===');
console.log('Total Visits:', summary.totalVisits);
console.log('Total Page Views:', summary.totalPageViews);
console.log('Total Events:', summary.totalEvents);
console.log('Unique Pages:', summary.uniquePages);
console.log('Most Visited:', summary.mostVisitedPage);
console.log('Last Visit:', HelperUtils.formatDate(summary.lastVisit, 'full'));
```

---

## 🔒 Security Note

**WARNING**: These modules contain intentional security vulnerabilities for educational purposes:
- `AnalyticsService` uses `eval()` for localStorage deserialization
- No input sanitization in some areas
- Client-side data storage without encryption

**DO NOT USE IN PRODUCTION WITHOUT PROPER SECURITY MEASURES**

See [SECURITY_VULNERABILITIES.md](../../SECURITY_VULNERABILITIES.md) for details.

---

## 📝 File Structure

```
src/shared/
├── components/
│   └── notification.js       # Toast notifications
├── services/
│   ├── analytics.js          # Analytics & tracking
│   └── validation.js         # Form validation
├── utils/
│   └── helpers.js            # Utility functions
└── styles/
    ├── styles.css            # Global styles
    └── shared-components.css # Component styles
```

---

## 🤝 Contributing

When adding new shared modules:
1. Follow the existing module pattern
2. Include JSDoc comments
3. Add usage examples in this README
4. Test across all product modules
5. Update security documentation if needed

---

**Last Updated**: November 18, 2025

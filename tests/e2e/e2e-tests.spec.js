// Playwright E2E Tests for Dojo 1.04 Website
// Run before and after migration to catch regressions

const { test, expect } = require('@playwright/test');

const BASE_URL = 'http://localhost:8000';

// ===========================================
// TEST SUITE: Dashboard Page
// ===========================================
test.describe('Dashboard Page', () => {
  test('should load and display main elements', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    
    // Check page title
    await expect(page).toHaveTitle(/Dashboard/);
    
    // Check main heading
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Dashboard');
    
    // Check subtitle
    const subtitle = page.locator('.subtitle');
    await expect(subtitle).toBeVisible();
  });

  test('should display navigation buttons', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    
    // Wait for Dojo to load and render buttons
    await page.waitForTimeout(3000);
    
    // Check for navigation buttons (Dijit renders as .dijitButton)
    const navButtons = page.locator('.dijitButton');
    await expect(navButtons.first()).toBeVisible();
    
    // Check main heading
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Dashboard');
  });

  test('should navigate to todo list page when button clicked', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    
    // Wait for Dojo to load
    await page.waitForTimeout(3000);
    
    // Click the todo button (Dijit button with onclick handler)
    const todoButton = page.locator('.dijitButton').filter({ hasText: 'Manage Personal Todos' });
    await todoButton.click();
    
    // Wait for navigation
    await page.waitForTimeout(2000);
    
    // Verify we navigated
    await expect(page).toHaveURL(/todo/);
  });

  test('should navigate to todo page when button clicked', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    
    // Wait for Dojo to load
    await page.waitForTimeout(3000);
    
    // Click the personal todo button
    await page.locator('button:has-text("Manage Personal Todos")').click();
    
    // Wait for navigation with longer timeout
    await page.waitForTimeout(2000);
    
    // Verify we're on the todo page by checking URL and heading
    await expect(page).toHaveURL(/todo.html/);
    const heading = page.locator('h1');
    await expect(heading).toContainText('Todo');
  });

  test('should have correct styling applied', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    
    // Wait for page to fully load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    // Check that container has background
    const container = page.locator('#container');
    await expect(container).toBeVisible();
    
    // Check that buttons exist
    const buttons = page.locator('button');
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should show todo count when inline onclick button clicked', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    await page.waitForTimeout(3000);
    
    // Set up dialog handler to capture alert
    let alertMessage = '';
    page.on('dialog', async dialog => {
      alertMessage = dialog.message();
      await dialog.accept();
    });
    
    // Click the "Show Todo Count" button with inline onclick
    await page.click('button:has-text("Show Todo Count")');
    
    // Wait for alert to be captured
    await page.waitForTimeout(500);
    
    // Verify alert was shown with expected message format
    expect(alertMessage).toContain('Welcome to Dashboard!');
    expect(alertMessage).toContain('todos saved');
  });
});

// ===========================================
// TEST SUITE: Todo List Page (uses dummyjson.com API)
// ===========================================
test.describe('Todo List Page (API)', () => {
  test('should load and display todos from API', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/contents.html`);
    
    // Wait for Dojo and API to load
    await page.waitForTimeout(3000);
    
    // Check heading
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Todo List');
    
    // Check table exists
    const table = page.locator('.contents-table');
    await expect(table).toBeVisible();
    
    // Check that todos loaded (should have rows)
    const rows = page.locator('.contents-table tbody tr');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display back button', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/contents.html`);
    
    const backButton = page.locator('text=Back to Dashboard');
    await expect(backButton).toBeVisible();
  });

  test('should navigate back to dashboard', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/contents.html`);
    
    // Wait for page load
    await page.waitForTimeout(3000);
    
    // Click back button
    await page.click('text=Back to Dashboard');
    
    // Wait for navigation
    await page.waitForURL(/.*dashboard.html/);
    
    // Verify we're back on dashboard
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Dashboard');
  });

  test('should display table with correct headers', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/contents.html`);
    
    // Wait for page load
    await page.waitForTimeout(3000);
    
    // Check table headers
    await expect(page.locator('th:has-text("#")')).toBeVisible();
    await expect(page.locator('th:has-text("Todo")')).toBeVisible();
    await expect(page.locator('th:has-text("User")')).toBeVisible();
    await expect(page.locator('th:has-text("Status")')).toBeVisible();
  });

  test('should display summary statistics', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/contents.html`);
    
    // Wait for API to load
    await page.waitForTimeout(3000);
    
    // Check summary contains expected text
    const summary = page.locator('#todoSummary');
    const summaryText = await summary.textContent();
    expect(summaryText).toContain('Showing');
    expect(summaryText).toContain('completed');
    expect(summaryText).toContain('pending');
  });
});

// ===========================================
// TEST SUITE: Todo Manager - Basic Operations
// ===========================================
test.describe('Todo Manager - Basic Operations', () => {
  test('should load todo page correctly', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to initialize
    
    // Check heading
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Todo Manager');
    
    // Check toolbar exists
    const toolbar = page.locator('.todo-toolbar');
    await expect(toolbar).toBeVisible();
    
    // Check Add New Todo button exists
    const addButton = page.locator('.add-todo-button');
    await expect(addButton).toBeVisible();
    
    // Check empty state or table is visible
    const container = page.locator('#todo-list-container');
    await expect(container).toBeVisible();
  });

  test('should display empty state message when no todos exist', async ({ page }) => {
    // Clear localStorage to ensure clean state
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForTimeout(3000);
    
    // Check for empty message
    const emptyMessage = page.locator('.empty-state');
    await expect(emptyMessage).toBeVisible();
  });

  test('should navigate to add todo page when button clicked', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Click Add New Todo button
    await page.click('.add-todo-button');
    
    // Wait for navigation
    await page.waitForURL(/.*add-todo.html/);
    
    // Verify we're on add-todo page
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Add New Todo');
  });

  test('should have filter dropdowns visible', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Check status filter dropdown
    const statusFilter = page.locator('#statusFilter');
    await expect(statusFilter).toBeVisible();
    
    // Check priority filter dropdown
    const priorityFilter = page.locator('#priorityFilter');
    await expect(priorityFilter).toBeVisible();
    
    // Check sort dropdown
    const sortSelect = page.locator('#sortSelect');
    await expect(sortSelect).toBeVisible();
  });

  test('should add a new todo successfully from add-todo page', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    
    // Wait for Backbone to load
    await page.waitForTimeout(3000);
    
    // Fill in the form
    await page.fill('input[id="title"]', 'Test Todo Item');
    await page.fill('textarea[id="description"]', 'This is a test description');
    
    // Click submit button
    await page.click('button[type="submit"]');
    
    // Accept the alert
    page.on('dialog', dialog => dialog.accept());
    
    // Wait a bit for the todo to be added and navigate back
    await page.waitForTimeout(1000);
    
    // Navigate back to todo list
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(2000);
    
    // Check that todo appears in table
    const todoTitle = page.locator('text=Test Todo Item');
    await expect(todoTitle).toBeVisible();
  });

  test('should have search and action buttons', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Check search input exists
    const searchInput = page.locator('#search-input');
    await expect(searchInput).toBeVisible();
    
    // Check search button exists
    const searchButton = page.locator('button:has-text("Search")');
    await expect(searchButton).toBeVisible();
    
    // Check Overdue button exists
    const overdueButton = page.locator('button:has-text("Overdue")');
    await expect(overdueButton).toBeVisible();
    
    // Check Statistics button exists
    const statsButton = page.locator('button:has-text("Statistics")');
    await expect(statsButton).toBeVisible();
    
    // Check new inline onclick buttons
    const clearFiltersButton = page.locator('button:has-text("Clear All Filters")');
    await expect(clearFiltersButton).toBeVisible();
    
    const reloadButton = page.locator('button:has-text("Reload Page")');
    await expect(reloadButton).toBeVisible();
  });

  test('should clear filters when Clear All Filters button clicked', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Set some filters
    await page.selectOption('#statusFilter', 'Completed');
    await page.selectOption('#priorityFilter', 'High');
    await page.selectOption('#sortSelect', 'priority');
    
    // Wait for filters to apply
    await page.waitForTimeout(1000);
    
    // Click Clear All Filters button
    await page.click('button:has-text("Clear All Filters")');
    await page.waitForTimeout(1000);
    
    // Verify filters are cleared
    const statusValue = await page.locator('#statusFilter').inputValue();
    const priorityValue = await page.locator('#priorityFilter').inputValue();
    const sortValue = await page.locator('#sortSelect').inputValue();
    
    expect(statusValue).toBe('');
    expect(priorityValue).toBe('');
    expect(sortValue).toBe('');
  });
});

// ===========================================
// TEST SUITE: Todo Manager - CRUD Operations
// ===========================================
test.describe('Todo Manager - CRUD Operations', () => {
  test('should toggle todo status', async ({ page }) => {
    // First add a todo on add-todo page
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(3000);
    
    page.on('dialog', dialog => dialog.accept());
    
    await page.fill('input[id="title"]', 'Toggle Test Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);
    
    // Navigate to todo list
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Get initial status
    const statusBadge = page.locator('.status-badge').first();
    const initialStatus = await statusBadge.textContent();
    
    // Click toggle button
    await page.click('button.btn-toggle');
    await page.waitForTimeout(500);
    
    // Get new status
    const newStatus = await statusBadge.textContent();
    
    // Verify status changed
    expect(initialStatus).not.toBe(newStatus);
  });

  test('should delete todo', async ({ page }) => {
    // First add a todo on add-todo page
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(3000);
    
    // Handle all dialogs
    page.on('dialog', dialog => dialog.accept());
    
    await page.fill('input[id="title"]', 'Delete Test Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);
    
    // Navigate to todo list
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Verify todo exists
    await expect(page.locator('text=Delete Test Todo')).toBeVisible();
    
    // Delete the todo
    await page.click('button.btn-delete');
    await page.waitForTimeout(300);
    
    // Verify empty state is back
    await expect(page.locator('.empty-state')).toBeVisible();
  });

  test('should display multiple todos when they exist', async ({ page }) => {
    // Add todos via add-todo page
    page.on('dialog', dialog => dialog.accept());
    
    for (let i = 1; i <= 3; i++) {
      await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
      await page.waitForTimeout(2000);
      await page.fill('input[id="title"]', `Todo ${i}`);
      await page.click('button[type="submit"]');
      await page.waitForTimeout(1000);
    }
    
    // Navigate to list page
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Check all three are visible
    await expect(page.locator('text=Todo 1')).toBeVisible();
    await expect(page.locator('text=Todo 2')).toBeVisible();
    await expect(page.locator('text=Todo 3')).toBeVisible();
  });

  test('should display priority badges', async ({ page }) => {
    // Add a todo with priority
    page.on('dialog', dialog => dialog.accept());
    
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(3000);
    
    await page.fill('input[id="title"]', 'Priority Todo');
    await page.selectOption('#priority', 'High');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);
    
    // Navigate to list
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Check that priority badge appears
    const priorityBadge = page.locator('.priority-badge');
    await expect(priorityBadge).toBeVisible();
  });
});

// ===========================================
// TEST SUITE: Todo Manager - Validation
// ===========================================
test.describe('Todo Manager - Validation', () => {
  test('should show alert when submitting empty title', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(3000);
    
    // Try to submit with empty title - HTML5 required attribute should prevent submission
    await page.click('button[type="submit"]');
    
    // Wait a bit
    await page.waitForTimeout(500);
    
    // Verify form is still visible (not submitted)
    const form = page.locator('#todo-form-container');
    await expect(form).toBeVisible();
  });

  test('should allow adding todo with only title', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(3000);
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add todo with only title
    await page.fill('input[id="title"]', 'Title Only Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(1000);
    
    // Navigate to todo list
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(2000);
    
    // Verify it was added
    await expect(page.locator('text=Title Only Todo')).toBeVisible();
  });
});

// ===========================================
// TEST SUITE: Visual Regression
// ===========================================
test.describe('Visual Regression Tests', () => {
  test('dashboard visual snapshot', async ({ page }) => {
    await page.goto(`${BASE_URL}/public/dashboard.html`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000); // Wait for Dojo widgets to render
    await expect(page).toHaveScreenshot('dashboard.png', { fullPage: true });
  });

  test('todo list API visual snapshot', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/contents.html`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000); // Wait for API and Dojo widgets to render
    await expect(page).toHaveScreenshot('todo-list-api.png', { fullPage: true });
  });

  test('todo manager visual snapshot', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000); // Wait for Dojo widgets to render
    await expect(page).toHaveScreenshot('todo-manager.png', { fullPage: true });
  });

  test('todo manager with data visual snapshot', async ({ page }) => {
    // First, add todos on the add-todo page
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(3000);
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add first todo
    await page.fill('input[id="title"]', 'Visual Test Todo 1');
    await page.fill('textarea[id="description"]', 'Test description 1');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(1000);
    
    // Add second todo
    await page.goto(`${BASE_URL}/src/products/todo/pages/add-todo.html`);
    await page.waitForTimeout(2000);
    await page.fill('input[id="title"]', 'Visual Test Todo 2');
    await page.fill('textarea[id="description"]', 'Test description 2');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(1000);
    
    // Now go to the todo list page to take snapshot
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    await expect(page).toHaveScreenshot('todo-manager-with-data.png', { fullPage: true });
  });
});


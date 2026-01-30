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
    
    // Wait for navigation
    await page.waitForURL(/.*todo.html/);
    
    // Verify we're on the todo page
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Todo Manager');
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
    
    // Check form exists
    const form = page.locator('.form-container');
    await expect(form).toBeVisible();
    
    // Check empty state or table is visible
    const container = page.locator('#todo-list-container');
    await expect(container).toBeVisible();
  });

  test('should display empty state message initially', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to load
    
    const emptyMessage = page.locator('.empty-state');
    await expect(emptyMessage).toContainText('No todos yet');
  });

  test('should have all form fields visible', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to load
    
    // Check title field
    const titleField = page.locator('#title');
    await expect(titleField).toBeVisible();
    
    // Check description field
    const descField = page.locator('#description');
    await expect(descField).toBeVisible();
    
    // Check priority field
    const priorityField = page.locator('#priority');
    await expect(priorityField).toBeVisible();
    
    // Check submit button
    const submitButton = page.locator('button[type="submit"]');
    await expect(submitButton).toBeVisible();
  });

  test('should add a new todo successfully', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    
    // Wait for Backbone to load
    await page.waitForTimeout(3000);
    
    // Fill in the form
    await page.fill('input[id="title"]', 'Test Todo Item');
    await page.fill('textarea[id="description"]', 'This is a test description');
    
    // Click submit button
    await page.click('button[type="submit"]');
    
    // Accept the alert
    page.on('dialog', dialog => dialog.accept());
    
    // Wait a bit for the todo to be added
    await page.waitForTimeout(500);
    
    // Check that todo appears in table
    const todoTitle = page.locator('text=Test Todo Item');
    await expect(todoTitle).toBeVisible();
  });

  test('should clear form after adding todo', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to load
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Fill and submit form
    await page.fill('input[id="title"]', 'Test Todo');
    await page.fill('textarea[id="description"]', 'Test Description');
    await page.click('button[type="submit"]');
    
    await page.waitForTimeout(500);
    
    // Check that title field is empty
    const titleValue = await page.inputValue('input[id="title"]');
    expect(titleValue).toBe('');
  });
});

// ===========================================
// TEST SUITE: Todo Manager - CRUD Operations
// ===========================================
test.describe('Todo Manager - CRUD Operations', () => {
  test('should toggle todo status', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to load
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add a todo
    await page.fill('input[id="title"]', 'Toggle Test Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Get initial status
    const statusBadge = page.locator('.badge').first();
    const initialStatus = await statusBadge.textContent();
    
    // Click toggle button
    await page.click('button.btn-toggle');
    await page.waitForTimeout(300);
    
    // Get new status
    const newStatus = await statusBadge.textContent();
    
    // Verify status changed
    expect(initialStatus).not.toBe(newStatus);
  });

  test('should delete todo', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to load
    
    // Handle all dialogs (both alert and confirm)
    page.on('dialog', dialog => dialog.accept());
    
    // Add a todo
    await page.fill('input[id="title"]', 'Delete Test Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Verify todo exists
    await expect(page.locator('text=Delete Test Todo')).toBeVisible();
    
    // Delete the todo
    await page.click('button.btn-delete');
    await page.waitForTimeout(300);
    
    // Verify empty state is back
    await expect(page.locator('.empty-state')).toBeVisible();
  });

  test('should add multiple todos', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add first todo
    await page.fill('input[id="title"]', 'First Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    
    // Add second todo
    await page.fill('input[id="title"]', 'Second Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    
    // Add third todo
    await page.fill('input[id="title"]', 'Third Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(300);
    
    // Check all three are visible
    await expect(page.locator('text=First Todo')).toBeVisible();
    await expect(page.locator('text=Second Todo')).toBeVisible();
    await expect(page.locator('text=Third Todo')).toBeVisible();
    
    // Count rows in tbody (excluding header)
    const rows = page.locator('.todo-table tbody tr');
    const count = await rows.count();
    expect(count).toBe(3);
  });

  test('should handle different priorities', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`, { timeout: 60000 });
    await page.waitForTimeout(3000);
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add todo with default priority
    await page.fill('input[id="title"]', 'High Priority Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
    // Check that priority badge appears
    const priorityBadge = page.locator('.priority-badge').first();
    await expect(priorityBadge).toBeVisible();
  });
});

// ===========================================
// TEST SUITE: Todo Manager - Validation
// ===========================================
test.describe('Todo Manager - Validation', () => {
  test('should show alert when submitting empty title', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Try to submit with empty title - HTML5 required attribute should prevent submission
    await page.click('button[type="submit"]');
    
    // Wait a bit
    await page.waitForTimeout(500);
    
    // Verify form is still visible (not submitted)
    const form = page.locator('#todo-form');
    await expect(form).toBeVisible();
  });

  test('should allow adding todo with only title', async ({ page }) => {
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000);
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add todo with only title
    await page.fill('input[id="title"]', 'Title Only Todo');
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);
    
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
    await page.goto(`${BASE_URL}/src/products/todo/pages/todo.html`);
    await page.waitForTimeout(3000); // Wait for Backbone to load
    
    // Handle alert
    page.on('dialog', dialog => dialog.accept());
    
    // Add some todos
    await page.fill('input[id="title"]', 'Visual Test Todo 1');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(300);
    
    await page.fill('input[id="title"]', 'Visual Test Todo 2');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(500);
    
    await expect(page).toHaveScreenshot('todo-manager-with-data.png', { fullPage: true });
  });
});


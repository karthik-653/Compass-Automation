// tests/gmew-automation.spec.js
const { test, expect } = require('@playwright/test');

test.describe('GMEW Application Automation', () => {
  test('Navigate to InBasket, select item, go to inventory, and send to OCR', async ({ page }) => {
    // Navigate to the application
    await page.goto('http://localhost:3000'); // Adjust URL as needed
    
    // Wait for the application to load
    await page.waitForLoadState('networkidle');
    
    // Step 1: Ensure we're on the InBasket tab (should be default)
    const inBasketTab = page.locator('button:has-text("InBasket")');
    await expect(inBasketTab).toHaveClass(/active/);
    console.log('✓ InBasket tab is active');
    
    // Step 2: Wait for work items table to be visible
    await page.waitForSelector('.work-items-table table tbody tr', { timeout: 10000 });
    console.log('✓ Work items table loaded');
    
    // Step 3: Get all available work items
    const workItemRows = page.locator('.work-items-table table tbody tr');
    const rowCount = await workItemRows.count();
    console.log(`✓ Found ${rowCount} work items`);
    
    // Step 4: Click on the first available work item
    const firstRow = workItemRows.first();
    await firstRow.click();
    console.log('✓ Clicked on first work item');
    
    // Step 5: Wait for work item detail section to appear
    await page.waitForSelector('.work-item-detail', { timeout: 5000 });
    console.log('✓ Work item detail section appeared');
    
    // Step 6: Verify the selected row has the 'selected' class
    await expect(firstRow).toHaveClass(/selected/);
    console.log('✓ Work item row is selected');
    
    // Step 7: Click on the Inventory tab (should be active by default)
    const inventoryTab = page.locator('.sub-tab:has-text("Inventory")');
    await inventoryTab.click();
    await expect(inventoryTab).toHaveClass(/active/);
    console.log('✓ Inventory tab is active');
    
    // Step 8: Wait for inventory content to load
    await page.waitForSelector('.inventory-content', { timeout: 5000 });
    console.log('✓ Inventory content loaded');
    
    // Step 9: Click on the document folder to expand it
    const documentFolder = page.locator('.directory-item');
    await documentFolder.click();
    console.log('✓ Clicked on document folder');
    
    // Step 10: Wait for folder contents to expand
    await page.waitForSelector('.folder-contents', { timeout: 5000 });
    console.log('✓ Folder contents expanded');
    
    // Step 11: Verify PDF file is visible
    const pdfFile = page.locator('.pdf-file');
    await expect(pdfFile).toBeVisible();
    console.log('✓ PDF file is visible');
    
    // Step 12: Verify Send to OCR button is visible
    const sendToOCRButton = page.locator('.send-to-ocr-btn');
    await expect(sendToOCRButton).toBeVisible();
    await expect(sendToOCRButton).toHaveText('Send to OCR');
    console.log('✓ Send to OCR button is visible');
    
    // Step 13: Set up dialog handler for the alert
    page.on('dialog', async dialog => {
      console.log(`✓ Dialog appeared: ${dialog.message()}`);
      await dialog.accept();
    });
    
    // Step 14: Click the Send to OCR button
    await sendToOCRButton.click();
    console.log('✓ Clicked Send to OCR button');
    
    // Step 15: Wait a bit for any async operations
    await page.waitForTimeout(1000);
    console.log('✓ Automation completed successfully');
  });

  test('Test with different work items', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    
    const workItemRows = page.locator('.work-items-table table tbody tr');
    const rowCount = await workItemRows.count();
    
    // Test each work item
    for (let i = 0; i < rowCount; i++) {
      console.log(`\n--- Testing work item ${i + 1} ---`);
      
      // Click on the work item
      await workItemRows.nth(i).click();
      await page.waitForSelector('.work-item-detail', { timeout: 5000 });
      
      // Get the confirm number for logging
      const confirmNumber = await workItemRows.nth(i).locator('td').first().textContent();
      console.log(`✓ Selected work item: ${confirmNumber}`);
      
      // Navigate to inventory
      const inventoryTab = page.locator('.sub-tab:has-text("Inventory")');
      await inventoryTab.click();
      await page.waitForSelector('.inventory-content', { timeout: 5000 });
      
      // Expand folder and send to OCR
      const documentFolder = page.locator('.directory-item');
      await documentFolder.click();
      await page.waitForSelector('.folder-contents', { timeout: 5000 });
      
      // Handle dialog
      page.on('dialog', async dialog => {
        console.log(`✓ OCR sent for ${confirmNumber}: ${dialog.message()}`);
        await dialog.accept();
      });
      
      const sendToOCRButton = page.locator('.send-to-ocr-btn');
      await sendToOCRButton.click();
      await page.waitForTimeout(500);
    }
  });

  test('Error handling and edge cases', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    
    // Test: Try to access inventory without selecting an item
    const inventoryTab = page.locator('.sub-tab:has-text("Inventory")');
    
    // Should not show inventory content if no item is selected
    const inventoryContent = page.locator('.inventory-content');
    await expect(inventoryContent).not.toBeVisible();
    console.log('✓ Inventory content hidden when no item selected');
    
    // Select an item and verify inventory becomes available
    const firstRow = page.locator('.work-items-table table tbody tr').first();
    await firstRow.click();
    await page.waitForSelector('.work-item-detail', { timeout: 5000 });
    
    await inventoryTab.click();
    await expect(inventoryContent).toBeVisible();
    console.log('✓ Inventory content shows after item selection');
  });
});

// Helper function to run the automation programmatically
async function runGMEWAutomation(page, options = {}) {
  const {
    waitTime = 1000,
    selectWorkItemIndex = 0,
    logProgress = true
  } = options;

  if (logProgress) console.log('Starting GMEW automation...');

  try {
    // Navigate to InBasket
    await page.goto('http://localhost:3000');
    await page.waitForLoadState('networkidle');
    
    // Select work item
    const workItemRows = page.locator('.work-items-table table tbody tr');
    await workItemRows.nth(selectWorkItemIndex).click();
    await page.waitForSelector('.work-item-detail', { timeout: 5000 });
    
    if (logProgress) console.log('✓ Work item selected');
    
    // Navigate to inventory
    const inventoryTab = page.locator('.sub-tab:has-text("Inventory")');
    await inventoryTab.click();
    await page.waitForSelector('.inventory-content', { timeout: 5000 });
    
    // Expand document folder
    const documentFolder = page.locator('.directory-item');
    await documentFolder.click();
    await page.waitForSelector('.folder-contents', { timeout: 5000 });
    
    if (logProgress) console.log('✓ Document folder expanded');
    
    // Handle dialog and send to OCR
    page.on('dialog', async dialog => {
      if (logProgress) console.log(`✓ OCR processing: ${dialog.message()}`);
      await dialog.accept();
    });
    
    const sendToOCRButton = page.locator('.send-to-ocr-btn');
    await sendToOCRButton.click();
    await page.waitForTimeout(waitTime);
    
    if (logProgress) console.log('✓ Automation completed successfully');
    
    return { success: true, message: 'Automation completed successfully' };
  } catch (error) {
    if (logProgress) console.error('✗ Automation failed:', error.message);
    return { success: false, message: error.message };
  }
}

module.exports = { runGMEWAutomation };
